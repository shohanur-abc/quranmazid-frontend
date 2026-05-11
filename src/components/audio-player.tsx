"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as Slider from "@radix-ui/react-slider";
import { Pause, Play, SkipForward, X, MoreHorizontal } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, } from "@/components/ui/tooltip";
import { useAudioStore } from "@/store/audio-store/audio-store";
import { useVirtualStore } from "@/store/virtual-store";


export const AudioPlayer = () => {
    const isVisible = useAudioStore((state) => state.isVisible);
    return isVisible ? <AudioPlayer$ /> : null;
};

export function AudioPlayer$() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const currentVerseIndexRef = useRef(-1);
    const nextVerseIndexRef = useRef(0);
    const virtualAyah = useVirtualStore((state) => state.virtualAyah);
    const staleVirtualAyah = useRef<HTMLLIElement | null>(null);

    const scrollToAyah = useVirtualStore((state) => state.scrollToAyah);
    const audioData = useAudioStore((state) => state.audioData);
    const setVisible = useAudioStore((state) => state.setVisible);

    const [isPlaying, setIsPlaying] = [useAudioStore(s => s.isPlaying), useAudioStore(s => s.setPlaying)];
    const [isLoading, setIsLoading] = [useAudioStore(s => s.isLoading), useAudioStore(s => s.setLoading)];
    const [currentTime, setCurrentTime] = useState(0);
    const [dragging, setDragging] = useState(false);
    const [currentVerseIndex, setCurrentVerseIndex] = useState(0);
    const pendingVerseKey = useAudioStore((state) => state.pendingVerseKey);
    const setPendingVerseKey = useAudioStore((state) => state.setPendingVerseKey);
    // labels
    const currentVerse = audioData?.verseTimings[currentVerseIndex];
    const [surahNumber, ayahNumber] = currentVerse?.verseKey.split(":") ?? [];
    const surahLabel = surahNumber ?? audioData?.surahNumber ?? "-";
    const ayahLabel = ayahNumber ?? "-";

    // handlers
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
            setActiveVerse(next.verseKey, virtualAyah, staleVirtualAyah, scrollToAyah);
        }
    }, [audioData, dragging, scrollToAyah, virtualAyah]);

    const handleSeeked = useCallback(() => {
        const audio = audioRef.current;
        if (!audio || !audioData) return;

        const currentMs = audio.currentTime * 1000;

        const verseIndex = audioData.verseTimings.findIndex(
            (v) => currentMs >= v.start && currentMs < v.end
        );

        currentVerseIndexRef.current = verseIndex;
        nextVerseIndexRef.current = verseIndex + 1;
        setCurrentVerseIndex(verseIndex);
        setCurrentTime(currentMs);
        console.log("Seeked to verse index:", verseIndex, "with verse key:", audioData.verseTimings[verseIndex]?.verseKey);
        setActiveVerse(audioData.verseTimings[verseIndex].verseKey, virtualAyah, staleVirtualAyah, scrollToAyah);
    }, [audioData, scrollToAyah, virtualAyah]);

    const handleSliderChange = ([v]: number[]) => {
        setDragging(true);
        setCurrentTime(v);
    };

    const handleSliderCommit = () => {
        setDragging(false);
        if (audioRef.current) {
            audioRef.current.currentTime = currentTime / 1000;
        }
    };

    const skipVerse = (direction: "next" | "prev") => {
        if (!audioData) return;
        const targetIndex =
            direction === "next"
                ? currentVerseIndexRef.current + 1
                : currentVerseIndexRef.current - 1;

        const target = audioData.verseTimings[targetIndex];
        if (!target || !audioRef.current) return;

        audioRef.current.currentTime = target.start / 1000;
    };

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || !audioData || !pendingVerseKey) return;

        const onCanPlay = () => {
            const verseIndex = audioData.verseTimings.findIndex(
                (v) => v.verseKey === pendingVerseKey
            );

            if (verseIndex !== -1) {
                audio.currentTime = audioData.verseTimings[verseIndex].start / 1000;
                currentVerseIndexRef.current = verseIndex;
                nextVerseIndexRef.current = verseIndex + 1;
                setCurrentVerseIndex(verseIndex);
                setActiveVerse(pendingVerseKey, virtualAyah, staleVirtualAyah, scrollToAyah);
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
    }, [audioData, pendingVerseKey, scrollToAyah, setIsLoading, setPendingVerseKey, virtualAyah]);

    // audio src set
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

    // event listeners
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const onPlay = () => setIsPlaying(true);
        const onPause = () => setIsPlaying(false);
        const onEnded = () => setIsPlaying(false);
        // const onCanPlay = () => setIsLoading(false);

        audio.addEventListener("play", onPlay);
        audio.addEventListener("pause", onPause);
        audio.addEventListener("ended", onEnded);
        // audio.addEventListener("canplay", onCanPlay);
        audio.addEventListener("timeupdate", handleTimeUpdate);
        audio.addEventListener("seeked", handleSeeked);

        return () => {
            audio.removeEventListener("play", onPlay);
            audio.removeEventListener("pause", onPause);
            audio.removeEventListener("ended", onEnded);
            // audio.removeEventListener("canplay", onCanPlay);
            audio.removeEventListener("timeupdate", handleTimeUpdate);
            audio.removeEventListener("seeked", handleSeeked);
        };
    }, [audioData, dragging, handleSeeked, handleTimeUpdate, setIsPlaying]);

    return (
        <TooltipProvider delayDuration={100}>
            <div className="fixed inset-x-0 bottom-0 z-50 flex h-16 items-center border-t bg-background px-3">

                {/* audio */}
                <audio ref={audioRef} />

                {/* slider */}
                <div className="absolute inset-x-0 top-0 -translate-y-1/2">
                    <Slider.Root
                        value={[currentTime]}
                        onValueChange={handleSliderChange}
                        onValueCommit={handleSliderCommit}
                        min={0}
                        max={audioData?.duration ?? 0}
                        step={1}
                        className="relative flex w-full items-center"
                    >
                        <Slider.Track className="relative h-1 w-full rounded-full bg-border">
                            <Slider.Range className="absolute h-full bg-primary" />
                        </Slider.Track>

                        <Tooltip open={dragging}>
                            <TooltipTrigger asChild>
                                <Slider.Thumb className="block size-3 rounded-full bg-primary" />
                            </TooltipTrigger>
                            <TooltipContent className="bg-primary text-primary-foreground">
                                <p>{formatTime(currentTime / 1000)}</p>
                            </TooltipContent>
                        </Tooltip>
                    </Slider.Root>
                </div>

                {/* left label */}
                <p className="hidden font-semibold md:block">
                    Surah {surahLabel} : {ayahLabel}
                </p>

                {/* center controls */}
                <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-6">
                    <span className="w-12 text-center font-mono text-sm text-muted-foreground">
                        {formatTime(currentTime / 1000)}
                    </span>

                    <IconButton>
                        <MoreHorizontal className="size-[18px]" />
                    </IconButton>

                    <div className="flex items-center gap-4">
                        <IconButton className="rotate-180" onClick={() => skipVerse("prev")}>
                            <SkipForward className="size-[18px]" />
                        </IconButton>

                        <IconButton
                            className="size-10 rounded-full bg-primary text-primary-foreground"
                            onClick={() => {
                                const audio = audioRef.current;
                                if (!audio || isLoading || !audioData) return;
                                if (isPlaying) audio.pause();
                                else audio.play();
                            }}
                            disabled={isLoading}
                        >
                            {isPlaying ? (
                                <Pause className="size-5" />
                            ) : (
                                <Play className="size-5" />
                            )}
                        </IconButton>

                        <IconButton onClick={() => skipVerse("next")}>
                            <SkipForward className="size-[18px]" />
                        </IconButton>
                    </div>

                    <IconButton
                        onClick={() => {
                            const audio = audioRef.current;
                            if (audio) audio.pause();
                            setVisible(false);
                        }}
                    >
                        <X className="size-[18px]" />
                    </IconButton>

                    <span className="w-12 text-center font-mono text-sm text-muted-foreground">
                        {formatTime((audioData?.duration ?? 0) / 1000)}
                    </span>
                </div>
            </div>
        </TooltipProvider>
    );
}

function IconButton({
    className,
    children,
    ...props
}: React.ComponentProps<"button">) {
    return (
        <button
            className={[
                "flex size-[34px] items-center justify-center rounded-full text-muted-foreground hover:bg-primary/10 active:scale-90",
                className,
            ].join(" ")}
            {...props}
        >
            {children}
        </button>
    );
}

function formatTime(seconds: number) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
}


let raf: number | null = null;

function setActiveVerse(
    idx: string,
    getEl: (ayahId: string) => HTMLLIElement | null,
    prevRef: React.MutableRefObject<HTMLLIElement | null>,
    scroll?: (key: string) => void,
) {
    scroll?.(idx);

    if (raf !== null) cancelAnimationFrame(raf);

    const startTime = performance.now();
    const MAX_WAIT = 5000;

    const waitForElement = () => {
        const el = getEl(idx);

        if (el) {
            prevRef.current?.removeAttribute("data-verse-active");
            el.dataset.verseActive = "true";
            prevRef.current = el;
            raf = null;
            return;
        }

        if (performance.now() - startTime > MAX_WAIT) {
            raf = null;
            return;
        }

        raf = requestAnimationFrame(waitForElement);
    };

    raf = requestAnimationFrame(waitForElement);
    scroll?.(idx);
}