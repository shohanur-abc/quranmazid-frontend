import { useCallback } from "react";
import type { QuranAudioData } from "@/features/play-audio/types";

export function useAudioPlayerHandlers({
    audioRef,
    audioData,
    isLoading,
    isPlaying,
    setVisible,
    currentTime,
    setCurrentTime,
    setDragging,
    currentVerseIndexRef,
}: {
    audioRef: React.RefObject<HTMLAudioElement | null>;
    audioData: QuranAudioData | null;
    isLoading: boolean;
    isPlaying: boolean;
    setVisible: (visible: boolean) => void;
    currentTime: number;
    setCurrentTime: (value: number) => void;
    setDragging: (value: boolean) => void;
    currentVerseIndexRef: React.MutableRefObject<number>;
}) {
    const onSliderChange = useCallback(([v]: number[]) => {
        setDragging(true);
        setCurrentTime(v);
    }, [setDragging, setCurrentTime]);

    const onSliderCommit = useCallback(() => {
        setDragging(false);
        if (audioRef.current) {
            audioRef.current.currentTime = currentTime / 1000;
        }
    }, [audioRef, currentTime, setDragging]);

    const onSkip = useCallback((direction: "next" | "prev") => {
        if (!audioData) return;

        const targetIndex = direction === "next"
            ? currentVerseIndexRef.current + 1
            : currentVerseIndexRef.current - 1;

        const target = audioData.verseTimings[targetIndex];
        if (!target || !audioRef.current) return;

        audioRef.current.currentTime = target.start / 1000;
    }, [audioData, audioRef, currentVerseIndexRef]);

    const onTogglePlay = useCallback(() => {
        const audio = audioRef.current;
        if (!audio || isLoading || !audioData) return;

        if (isPlaying) audio.pause();
        else audio.play();
    }, [audioData, audioRef, isLoading, isPlaying]);

    const onClose = useCallback(() => {
        const audio = audioRef.current;
        if (audio) audio.pause();
        setVisible(false);
    }, [audioRef, setVisible]);

    return {
        onSliderChange,
        onSliderCommit,
        onTogglePlay,
        onSkipPrev: () => onSkip("prev"),
        onSkipNext: () => onSkip("next"),
        onClose,
    };
}
