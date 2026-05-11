import type { QuranAudioData, RawSurahAudio, Segment, VerseTiming } from "./types";

const getBackendBaseUrl = () => {
    return (
        process.env.NEXT_PUBLIC_BACKEND_URL ||
        process.env.NEXT_PUBLIC_BASE_URL ||
        "http://localhost:5000"
    );
};

const toNumber = (value: number | string) => {
    if (typeof value === "number") return value;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
};

const normalizeSegments = (segments: number[][]): Segment[] => {
    const normalized = segments
        .map((seg) => {
            const index = toNumber(seg[0] ?? 0);
            const start = toNumber(seg[1] ?? 0);
            const end = toNumber(seg[2] ?? start);
            return {
                index,
                start: Math.min(start, end),
                end: Math.max(start, end),
            };
        })
        .filter((seg) => seg.index > 0)
        .sort((a, b) => a.start - b.start);

    return normalized;
};

export const normalizeSurahAudio = (raw: RawSurahAudio): QuranAudioData => {
    const verseTimings: VerseTiming[] = raw.verse_timings
        .map((verse) => ({
            verseKey: verse.verse_key,
            start: toNumber(verse.timestamp_from),
            end: toNumber(verse.timestamp_to),
            segments: normalizeSegments(verse.segments),
        }))
        .filter((verse) => Number.isFinite(verse.start))
        .sort((a, b) => a.start - b.start);

    return {
        surahNumber: raw.chapter_id,
        audioUrl: raw.audio_url,
        duration: toNumber(raw.duration),
        verseTimings,
    };
};

export const fetchSurahAudio = async (surahNumber: number): Promise<QuranAudioData> => {
    const baseUrl = getBackendBaseUrl();
    const url = `${baseUrl}/ayahs/audio?surah=${surahNumber}`;
    const response = await fetch(url, { cache: "no-store" });

    if (!response.ok) {
        throw new Error(`Failed to fetch audio timings for surah ${surahNumber}`);
    }

    const raw = (await response.json()) as RawSurahAudio;
    return normalizeSurahAudio(raw);
};
