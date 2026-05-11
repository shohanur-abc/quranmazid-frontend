import { useCallback, useEffect, useRef } from "react";
import type { QuranAudioData } from "@/features/play-audio/types";


const wordRefs = new Map<string, HTMLElement>();


export function useActiveWordTracker({
    audioData,
    currentVerseIndexRef,
    staleVirtualAyah,
}: {
    audioData: QuranAudioData | null;
    currentVerseIndexRef: React.MutableRefObject<number>;
    staleVirtualAyah: React.MutableRefObject<HTMLLIElement | null>;
}) {
    const activeWordRef = useRef<HTMLElement | null>(null);
    const activeAyahWordRefs = useRef<Map<string, HTMLElement>>(new Map());
    const activeVerseKeyRef = useRef<string | null>(null);
    const activeSegmentIndexRef = useRef<number>(-1);

    const setActiveWordElement = useCallback((wordId: string) => {
        const fromActiveAyah = activeAyahWordRefs.current.get(wordId);
        const nextWordEl = fromActiveAyah ?? wordRefs.get(wordId);

        if (!nextWordEl) return;

        const prevWordEl = activeWordRef.current;
        if (prevWordEl && prevWordEl !== nextWordEl) {
            prevWordEl.removeAttribute("data-word-active");
        }

        nextWordEl.dataset.wordActive = "true";
        activeWordRef.current = nextWordEl;
    }, []);

    const collectActiveAyahWordRefs = useCallback((verseKey: string, ayahEl: HTMLLIElement | null) => {
        const nextWordMap = new Map<string, HTMLElement>();

        if (ayahEl) {
            const wordElements = ayahEl.querySelectorAll<HTMLElement>("li[id]");
            wordElements.forEach((wordEl) => {
                if (!wordEl.id) return;
                nextWordMap.set(wordEl.id, wordEl);
            });
        }

        activeAyahWordRefs.current = nextWordMap;
        activeVerseKeyRef.current = verseKey;
        activeSegmentIndexRef.current = -1;

        if (activeWordRef.current && !nextWordMap.has(activeWordRef.current.id)) {
            activeWordRef.current.removeAttribute("data-word-active");
            activeWordRef.current = null;
        }
    }, []);

    const syncActiveWord = useCallback((currentMs: number) => {
        if (!audioData) return;

        const verse = audioData.verseTimings[currentVerseIndexRef.current];
        if (!verse?.segments?.length) return;

        if (activeVerseKeyRef.current !== verse.verseKey && staleVirtualAyah.current?.id === verse.verseKey) {
            collectActiveAyahWordRefs(verse.verseKey, staleVirtualAyah.current);
        }

        const startIdx = activeSegmentIndexRef.current;
        let nextIdx = startIdx;
        const currentSeg = startIdx >= 0 ? verse.segments[startIdx] : undefined;

        if (!currentSeg || currentMs < currentSeg.start || currentMs > currentSeg.end) {
            nextIdx = verse.segments.findIndex((segment) => currentMs >= segment.start && currentMs < segment.end);
            if (nextIdx === -1 && currentMs >= verse.segments[verse.segments.length - 1].end) {
                nextIdx = verse.segments.length - 1;
            }
        } else {
            const upcoming = verse.segments[startIdx + 1];
            if (upcoming && currentMs >= upcoming.start) {
                nextIdx = startIdx + 1;
            }
        }

        if (nextIdx < 0 || nextIdx >= verse.segments.length || nextIdx === startIdx) return;

        activeSegmentIndexRef.current = nextIdx;
        const wordId = `${verse.verseKey}:${verse.segments[nextIdx].index}`;
        setActiveWordElement(wordId);
    }, [audioData, collectActiveAyahWordRefs, currentVerseIndexRef, setActiveWordElement, staleVirtualAyah]);

    useEffect(() => {
        return () => {
            activeWordRef.current?.removeAttribute("data-word-active");
            activeWordRef.current = null;
            activeAyahWordRefs.current.clear();
            activeVerseKeyRef.current = null;
            activeSegmentIndexRef.current = -1;
        };
    }, []);

    return {
        collectActiveAyahWordRefs,
        syncActiveWord,
    };
}
