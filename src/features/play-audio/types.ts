export type Segment = {
    index: number;
    start: number;
    end: number;
};

export type VerseTiming = {
    verseKey: string;
    start: number;
    end: number;
    segments: Segment[];
};

export type QuranAudioData = {
    surahNumber: number;
    audioUrl: string;
    duration: number;
    verseTimings: VerseTiming[];
};

export type RawVerseTiming = {
    verse_key: string;
    timestamp_from: number;
    timestamp_to: number;
    segments: number[][];
};

export type RawSurahAudio = {
    chapter_id: number;
    audio_url: string;
    duration: number;
    verse_timings: RawVerseTiming[];
};