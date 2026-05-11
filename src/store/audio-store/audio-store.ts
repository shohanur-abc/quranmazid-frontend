import { create } from "zustand";
import type { QuranAudioData } from "./types";
import { fetchSurahAudio } from "./surahAudio";

type State = {
    audioData: QuranAudioData | null;
    currentVerseKey: string | null;
    pendingVerseKey: string | null;
    isVisible: boolean;
    isLoading: boolean;
    isPlaying: boolean;
    error: string | null;

    setAudioData: (data: QuranAudioData | null) => void;
    setCurrentVerseKey: (key: string | null) => void;
    setPendingVerseKey: (key: string | null) => void;
    setVisible: (v: boolean) => void;
    setLoading: (v: boolean) => void;
    setPlaying: (v: boolean) => void;
    setError: (message: string | null) => void;
    requestPlay: (verseKey: string) => Promise<void>;
};

export const useAudioStore = create<State>(set => ({
    audioData: null,
    currentVerseKey: null,
    pendingVerseKey: null,
    isVisible: false,
    isLoading: false,
    isPlaying: false,
    error: null,

    setAudioData: data => set({ audioData: data }),
    setCurrentVerseKey: key => set({ currentVerseKey: key }),
    setPendingVerseKey: key => set({ pendingVerseKey: key }),
    setVisible: v => set({ isVisible: v }),
    setLoading: v => set({ isLoading: v }),
    setPlaying: v => set({ isPlaying: v }),
    setError: message => set({ error: message }),
    requestPlay: async (verseKey: string) => {
        const [surahStr] = verseKey.split(":");
        const surahNumber = Number.parseInt(surahStr ?? "", 10);

        if (!Number.isFinite(surahNumber)) {
            set({ error: "Invalid verse key", isVisible: true });
            return;
        }

        set({
            isVisible: true,
            isLoading: true,
            error: null,
            pendingVerseKey: verseKey,
        });

        try {
            const data = await fetchSurahAudio(surahNumber);
            set({ audioData: data, isLoading: false });
        } catch (err) {
            const message = err instanceof Error ? err.message : "Failed to load audio";
            set({ error: message, isLoading: false });
        }
    },
}));