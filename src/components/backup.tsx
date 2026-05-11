"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as Slider from "@radix-ui/react-slider";
import {
    Pause,
    Play,
    SkipForward,
    X,
    MoreHorizontal,
} from "lucide-react";

import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { useAudioStore } from "@/store/audio-store/audio-store";
import { startEngine, stopEngine } from "@/store/audio-store/timingEngine";

export const AudioPlayer = () => {
    const isVisible = useAudioStore((state) => state.isVisible);
    return isVisible ? <AudioPlayer$ /> : null;
}
export function AudioPlayer$() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const lastAudioUrl = useRef<string | null>(null);

    const [pendingVerseKey, setPendingVerseKey] = [useAudioStore(s => s.pendingVerseKey), useAudioStore(s => s.setPendingVerseKey)];
    const [currentVerseKey, setCurrentVerseKey] = [useAudioStore(s => s.currentVerseKey), useAudioStore(s => s.setCurrentVerseKey)];
    const [isPlaying, setPlaying] = [useAudioStore(s => s.isPlaying), useAudioStore(s => s.setPlaying)];

    const audioData = useAudioStore((state) => state.audioData);
    const isLoading = useAudioStore((state) => state.isLoading);
    const setVisible = useAudioStore((state) => state.setVisible);

    const [currentTime, setCurrentTime] = useState(0);
    const [dragging, setDragging] = useState(false);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };
    // sync UI with audio
    useEffect(() => {
        const audio = audioRef.current;
        console.log("audio", audio);
        if (!audio) return;

        const onTimeUpdate = () => {
            setCurrentTime(audio.currentTime * 1000);
        };

        audio.addEventListener("timeupdate", onTimeUpdate);

        return () => {
            audio.removeEventListener("timeupdate", onTimeUpdate);
        };
    }, []);

    const verseStartMs = useMemo(() => {
        if (!audioData || !pendingVerseKey) return 0;
        const verse = audioData.verseTimings.find(
            (entry) => entry.verseKey === pendingVerseKey
        );
        return verse?.start ?? 0;
    }, [audioData, pendingVerseKey]);

    const [surahLabel, ayahLabel] = useMemo(() => {
        console.log("currentVerseKey", currentVerseKey, "pendingVerseKey", pendingVerseKey);
        const key = currentVerseKey ?? pendingVerseKey ?? "";
        const parts = key.split(":");
        const surahNumber = Number.parseInt(parts[0] ?? "", 10);
        const ayahNumber = Number.parseInt(parts[1] ?? "", 10);
        return [Number.isFinite(surahNumber) ? surahNumber : "Surah", ayahNumber || 1];
    }, [currentVerseKey, pendingVerseKey]);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || !audioData || !pendingVerseKey) return;

        if (lastAudioUrl.current !== audioData.audioUrl) {
            audio.src = audioData.audioUrl;
            lastAudioUrl.current = audioData.audioUrl;
        }

        audio.currentTime = verseStartMs / 1000;
        audio.play().catch((err) => console.error("Audio play failed:", err));
        setCurrentVerseKey(pendingVerseKey);
        setPendingVerseKey(null);
    }, [audioData, pendingVerseKey, verseStartMs, setCurrentVerseKey, setPendingVerseKey]);

    return (
        <TooltipProvider delayDuration={100}>
            <div className="relative flex h-16 w-full items-center border-b px-3">

                {/* audio */}
                <audio
                    ref={audioRef}
                    onPlay={() => {
                        if (!audioRef.current || !audioData) return;
                        setPlaying(true);
                        startEngine(audioRef.current, audioData, {
                            scroll: true,
                            onVerseChange: setCurrentVerseKey,
                        });
                    }}
                    onPause={() => {
                        setPlaying(false);
                        stopEngine();
                    }}
                    onEnded={() => {
                        setPlaying(false);
                        stopEngine();
                    }}
                />

                {/* slider */}
                <div className="absolute inset-x-0 top-0 -translate-y-1/2">
                    <Slider.Root
                        value={[currentTime]}
                        onValueChange={([v]) => {
                            setDragging(true);
                            setCurrentTime(v);

                            if (audioRef.current) {
                                audioRef.current.currentTime = v / 1000;
                            }
                        }}
                        onValueCommit={() => setDragging(false)}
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

                        <IconButton className="rotate-180">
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

                        <IconButton>
                            <SkipForward className="size-[18px]" />
                        </IconButton>

                    </div>

                    <IconButton
                        onClick={() => {
                            const audio = audioRef.current;
                            if (audio) audio.pause();
                            stopEngine();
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