"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { getWordRef } from "@/store/audio-store/domManager";
import { useAudioStore } from "@/store/audio-store/audio-store";
import { useVirtualStore } from "@/store/virtual-store";
import { setActiveVerse } from "./set-active-verse";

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
    const virtualAyah = useVirtualStore((state) => state.virtualAyah);
    const staleVirtualAyah = useRef<HTMLLIElement | null>(null);
    const activeWordRef = useRef<HTMLElement | null>(null);
    const activeAyahWordRefs = useRef<Map<string, HTMLElement>>(new Map());
    const activeVerseKeyRef = useRef<string | null>(null);
    const activeSegmentIndexRef = useRef<number>(-1);

    const scrollToAyah = useVirtualStore((state) => state.scrollToAyah);
    const audioData = useAudioStore((state) => state.audioData);
    const setVisible = useAudioStore((state) => state.setVisible);

    const [isPlaying, setIsPlaying] = [useAudioStore((s) => s.isPlaying), useAudioStore((s) => s.setPlaying)];
    const [isLoading, setIsLoading] = [useAudioStore((s) => s.isLoading), useAudioStore((s) => s.setLoading)];
    const [currentTime, setCurrentTime] = useState(0);
    const [dragging, setDragging] = useState(false);
    const [currentVerseIndex, setCurrentVerseIndex] = useState(0);
    const pendingVerseKey = useAudioStore((state) => state.pendingVerseKey);
    const setPendingVerseKey = useAudioStore((state) => state.setPendingVerseKey);

    const currentVerse = audioData?.verseTimings[currentVerseIndex];
    const [surahNumber, ayahNumber] = currentVerse?.verseKey.split(":") ?? [];
    const surahLabel = surahNumber ?? audioData?.surahNumber ?? "-";
    const ayahLabel = ayahNumber ?? "-";

    const setActiveWordElement = useCallback((wordId: string) => {
        const fromActiveAyah = activeAyahWordRefs.current.get(wordId);
        const nextWordEl = fromActiveAyah ?? getWordRef(wordId);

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
    }, [audioData, collectActiveAyahWordRefs, setActiveWordElement]);

    useEffect(() => {
        return () => {
            activeWordRef.current?.removeAttribute("data-word-active");
            activeWordRef.current = null;
            activeAyahWordRefs.current.clear();
            activeVerseKeyRef.current = null;
            activeSegmentIndexRef.current = -1;
        };
    }, []);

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
            setActiveVerse(next.verseKey, virtualAyah, staleVirtualAyah, scrollToAyah, collectActiveAyahWordRefs);
        }
        syncActiveWord(currentMs);
    }, [audioData, collectActiveAyahWordRefs, dragging, scrollToAyah, syncActiveWord, virtualAyah]);

    const handleSeeked = useCallback(() => {
        const audio = audioRef.current;
        if (!audio || !audioData) return;

        const currentMs = audio.currentTime * 1000;

        const verseIndex = audioData.verseTimings.findIndex((v) => currentMs >= v.start && currentMs < v.end);

        currentVerseIndexRef.current = verseIndex;
        nextVerseIndexRef.current = verseIndex + 1;
        setCurrentVerseIndex(verseIndex);
        setCurrentTime(currentMs);
        setActiveVerse(audioData.verseTimings[verseIndex].verseKey, virtualAyah, staleVirtualAyah, scrollToAyah, collectActiveAyahWordRefs);
        syncActiveWord(currentMs);
    }, [audioData, collectActiveAyahWordRefs, scrollToAyah, syncActiveWord, virtualAyah]);

    const onSliderChange = useCallback(([v]: number[]) => {
        setDragging(true);
        setCurrentTime(v);
    }, []);

    const onSliderCommit = useCallback(() => {
        setDragging(false);
        if (audioRef.current) {
            audioRef.current.currentTime = currentTime / 1000;
        }
    }, [currentTime]);

    const onSkip = useCallback((direction: "next" | "prev") => {
        if (!audioData) return;
        const targetIndex = direction === "next" ? currentVerseIndexRef.current + 1 : currentVerseIndexRef.current - 1;

        const target = audioData.verseTimings[targetIndex];
        if (!target || !audioRef.current) return;

        audioRef.current.currentTime = target.start / 1000;
    }, [audioData]);

    const onTogglePlay = useCallback(() => {
        const audio = audioRef.current;
        if (!audio || isLoading || !audioData) return;
        if (isPlaying) audio.pause();
        else audio.play();
    }, [audioData, isLoading, isPlaying]);

    const onClose = useCallback(() => {
        const audio = audioRef.current;
        if (audio) audio.pause();
        setVisible(false);
    }, [setVisible]);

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
                setActiveVerse(pendingVerseKey, virtualAyah, staleVirtualAyah, scrollToAyah, collectActiveAyahWordRefs);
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
    }, [audioData, collectActiveAyahWordRefs, pendingVerseKey, scrollToAyah, setIsLoading, setPendingVerseKey, virtualAyah]);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || !audioData) return;

        audio.src = audioData.audioUrl;
        audio.load();
        setIsLoading(true);
        setCurrentTime(0);
        currentVerseIndexRef.current = -1;
        nextVerseIndexRef.current = 0;
        setCurrentVerseIndex(0);
    }, [audioData, setIsLoading]);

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
    }, [audioData, dragging, handleSeeked, handleTimeUpdate, setIsPlaying]);

    return {
        audioRef,
        isPlaying,
        isLoading,
        currentTime,
        dragging,
        duration: audioData?.duration ?? 0,
        surahLabel,
        ayahLabel,
        onSliderChange,
        onSliderCommit,
        onTogglePlay,
        onSkipPrev: () => onSkip("prev"),
        onSkipNext: () => onSkip("next"),
        onClose,
    };
}
