"use client";

import { useCallback, useEffect, useRef } from "react";
import type { RefObject } from "react";
import { useAudioStore } from "@/features/play-audio/audio-store";
import { useVirtualStore } from "@/features/play-audio/virtual-store";
import { useActiveVerseTracker } from "./use-active-verse-tracker";
import { useActiveWordTracker } from "./use-active-word-tracker";
import { useAudioPlayerHandlers } from "./use-audio-player-handlers";
import { useAudioPlayerState } from "./use-audio-player-state";

export type AudioPlayerController = {
    audioRef: RefObject<HTMLAudioElement | null>;
    isPlaying: boolean;
    isLoading: boolean;
    currentTime: number;
    dragging: boolean;
    duration: number;
    surahLabel: string | number;
    ayahLabel: string | number;
    onSliderChange: (value: number[]) => void;
    onSliderCommit: () => void;
    onTogglePlay: () => void;
    onSkipPrev: () => void;
    onSkipNext: () => void;
    onClose: () => void;
};

export function useAudioPlayerController(): AudioPlayerController {
    const audioRef = useRef<HTMLAudioElement>(null);
    const currentVerseIndexRef = useRef(-1);
    const nextVerseIndexRef = useRef(0);
    const staleVirtualAyah = useRef<HTMLLIElement | null>(null);

    const virtualAyah = useVirtualStore((state) => state.virtualAyah);
    const scrollToAyah = useVirtualStore((state) => state.scrollToAyah);

    const audioData = useAudioStore((state) => state.audioData);
    const setVisible = useAudioStore((state) => state.setVisible);
    const pendingVerseKey = useAudioStore((state) => state.pendingVerseKey);
    const setPendingVerseKey = useAudioStore((state) => state.setPendingVerseKey);

    const isPlaying = useAudioStore((s) => s.isPlaying);
    const setIsPlaying = useAudioStore((s) => s.setPlaying);
    const isLoading = useAudioStore((s) => s.isLoading);
    const setIsLoading = useAudioStore((s) => s.setLoading);

    const {
        currentTime,
        dragging,
        currentVerseIndex,
        setCurrentTime,
        setDragging,
        setCurrentVerseIndex,
        resetForNewAudio,
    } = useAudioPlayerState();

    const currentVerse = audioData?.verseTimings[currentVerseIndex];
    const [surahNumber, ayahNumber] = currentVerse?.verseKey.split(":") ?? [];
    const surahLabel = surahNumber ?? audioData?.surahNumber ?? "-";
    const ayahLabel = ayahNumber ?? "-";

    const { collectActiveAyahWordRefs, syncActiveWord } = useActiveWordTracker({
        audioData,
        currentVerseIndexRef,
        staleVirtualAyah,
    });

    const { activateVerse } = useActiveVerseTracker({
        virtualAyah,
        scrollToAyah,
        onAyahElementReady: collectActiveAyahWordRefs,
        staleVirtualAyah,
    });

    const handleTimeUpdate = useCallback(() => {
        const audio = audioRef.current;
        if (!audio || !audioData) return;

        const currentMs = audio.currentTime * 1000;

        if (!dragging) setCurrentTime(currentMs);

        const next = audioData.verseTimings[nextVerseIndexRef.current];
        if (next && currentMs >= next.start) {
            currentVerseIndexRef.current = nextVerseIndexRef.current;
            setCurrentVerseIndex(nextVerseIndexRef.current);
            nextVerseIndexRef.current += 1;
            activateVerse(next.verseKey);
        }

        syncActiveWord(currentMs);
    }, [activateVerse, audioData, dragging, setCurrentTime, setCurrentVerseIndex, syncActiveWord]);

    const handleSeeked = useCallback(() => {
        const audio = audioRef.current;
        if (!audio || !audioData) return;

        const currentMs = audio.currentTime * 1000;
        const verseIndex = audioData.verseTimings.findIndex((v) => currentMs >= v.start && currentMs < v.end);

        currentVerseIndexRef.current = verseIndex;
        nextVerseIndexRef.current = verseIndex + 1;
        setCurrentVerseIndex(verseIndex);
        setCurrentTime(currentMs);

        activateVerse(audioData.verseTimings[verseIndex].verseKey);
        syncActiveWord(currentMs);
    }, [activateVerse, audioData, setCurrentTime, setCurrentVerseIndex, syncActiveWord]);

    const handlers = useAudioPlayerHandlers({
        audioRef,
        audioData,
        isLoading,
        isPlaying,
        setVisible,
        currentTime,
        setCurrentTime,
        setDragging,
        currentVerseIndexRef,
    });

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || !audioData || !pendingVerseKey) return;

        const onCanPlay = () => {
            const verseIndex = audioData.verseTimings.findIndex((v) => v.verseKey === pendingVerseKey);

            if (verseIndex !== -1) {
                audio.currentTime = audioData.verseTimings[verseIndex].start / 1000;
                currentVerseIndexRef.current = verseIndex;
                nextVerseIndexRef.current = verseIndex + 1;
                setCurrentVerseIndex(verseIndex);
                activateVerse(pendingVerseKey);
            }

            setPendingVerseKey(null);
            setIsLoading(false);
            audio.play();
            audio.removeEventListener("canplay", onCanPlay);
        };

        audio.addEventListener("canplay", onCanPlay);

        return () => {
            audio.removeEventListener("canplay", onCanPlay);
        };
    }, [activateVerse, audioData, pendingVerseKey, setCurrentVerseIndex, setIsLoading, setPendingVerseKey]);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || !audioData) return;

        audio.src = audioData.audioUrl;
        audio.load();
        setIsLoading(true);
        resetForNewAudio();
        currentVerseIndexRef.current = -1;
        nextVerseIndexRef.current = 0;
    }, [audioData, resetForNewAudio, setIsLoading]);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const onPlay = () => setIsPlaying(true);
        const onPause = () => setIsPlaying(false);
        const onEnded = () => setIsPlaying(false);

        audio.addEventListener("play", onPlay);
        audio.addEventListener("pause", onPause);
        audio.addEventListener("ended", onEnded);
        audio.addEventListener("timeupdate", handleTimeUpdate);
        audio.addEventListener("seeked", handleSeeked);

        return () => {
            audio.removeEventListener("play", onPlay);
            audio.removeEventListener("pause", onPause);
            audio.removeEventListener("ended", onEnded);
            audio.removeEventListener("timeupdate", handleTimeUpdate);
            audio.removeEventListener("seeked", handleSeeked);
        };
    }, [audioData, handleSeeked, handleTimeUpdate, setIsPlaying]);

    return {
        audioRef,
        isPlaying,
        isLoading,
        currentTime,
        dragging,
        duration: audioData?.duration ?? 0,
        surahLabel,
        ayahLabel,
        onSliderChange: handlers.onSliderChange,
        onSliderCommit: handlers.onSliderCommit,
        onTogglePlay: handlers.onTogglePlay,
        onSkipPrev: handlers.onSkipPrev,
        onSkipNext: handlers.onSkipNext,
        onClose: handlers.onClose,
    };
}
