import { clearActive, scrollToVerse, setActiveVerse, setActiveWord } from "./domManager";
import type { QuranAudioData, VerseTiming } from "./types";

let raf: number | null = null;

let data: QuranAudioData | null = null;
let verseIndex = 0;
let segmentIndex = 0;
let viewMode: "word" | "verse" = "verse";
let onVerseChange: ((verseKey: string) => void) | null = null;

const findVerseIndex = (verses: VerseTiming[], time: number) => {
    let low = 0;
    let high = verses.length - 1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const verse = verses[mid];
        if (!verse) break;

        if (time < verse.start) {
            high = mid - 1;
        } else if (time > verse.end) {
            low = mid + 1;
        } else {
            return mid;
        }
    }

    return Math.max(0, Math.min(verses.length - 1, low - 1));
};

const findSegmentIndex = (segments: VerseTiming["segments"], time: number) => {
    let low = 0;
    let high = segments.length - 1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const seg = segments[mid];
        if (!seg) break;

        if (time < seg.start) {
            high = mid - 1;
        } else if (time > seg.end) {
            low = mid + 1;
        } else {
            return mid;
        }
    }

    return Math.max(0, Math.min(segments.length - 1, low - 1));
};

const applyVerseChange = (verseKey: string, shouldScroll: boolean) => {
    setActiveVerse(verseKey);
    if (viewMode === "word") {
        const verse = data?.verseTimings[verseIndex];
        const seg = verse?.segments[segmentIndex];
        if (verse && seg) {
            setActiveWord(`${verse.verseKey}:${seg.index}`);
        }
    }

    if (shouldScroll) {
        scrollToVerse(verseKey);
    }

    onVerseChange?.(verseKey);
};

export function startEngine(
    audio: HTMLAudioElement,
    d: QuranAudioData,
    options?: { scroll?: boolean; onVerseChange?: (verseKey: string) => void }
) {
    data = d;
    onVerseChange = options?.onVerseChange ?? null;

    const verses = data.verseTimings;
    if (!verses.length) return;

    const time = audio.currentTime * 1000;
    verseIndex = findVerseIndex(verses, time);
    const currentVerse = verses[verseIndex];
    segmentIndex = currentVerse ? findSegmentIndex(currentVerse.segments, time) : 0;

    applyVerseChange(currentVerse.verseKey, options?.scroll ?? true);

    const loop = () => {
        const now = audio.currentTime * 1000;
        const verse = verses[verseIndex];
        if (!verse) return;

        if (now < verse.start || now > verse.end) {
            const nextVerseIndex = findVerseIndex(verses, now);
            if (nextVerseIndex !== verseIndex) {
                verseIndex = nextVerseIndex;
                const nextVerse = verses[verseIndex];
                segmentIndex = findSegmentIndex(nextVerse.segments, now);
                applyVerseChange(nextVerse.verseKey, true);
            }
        }

        const segments = verses[verseIndex].segments;
        if (segments.length) {
            let nextSegmentIndex = segmentIndex;
            const currentSegment = segments[segmentIndex];

            if (!currentSegment || now < currentSegment.start || now > currentSegment.end) {
                nextSegmentIndex = findSegmentIndex(segments, now);
            } else {
                const upcoming = segments[segmentIndex + 1];
                if (upcoming && now >= upcoming.start) {
                    nextSegmentIndex = segmentIndex + 1;
                }
            }

            if (nextSegmentIndex !== segmentIndex) {
                segmentIndex = nextSegmentIndex;
                if (viewMode === "word") {
                    const seg = segments[segmentIndex];
                    setActiveWord(`${verses[verseIndex].verseKey}:${seg.index}`);
                }
            }
        }

        raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
}

export function stopEngine() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    data = null;
    onVerseChange = null;
    clearActive();
}

export function setViewMode(mode: "word" | "verse") {
    viewMode = mode;
    if (!data) return;

    const verse = data.verseTimings[verseIndex];
    if (!verse) return;

    setActiveVerse(verse.verseKey);
    if (mode === "word") {
        const seg = verse.segments[segmentIndex];
        if (seg) {
            setActiveWord(`${verse.verseKey}:${seg.index}`);
        }
    } else {
        clearActive();
        setActiveVerse(verse.verseKey);
    }

    scrollToVerse(verse.verseKey);
}