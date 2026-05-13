"use client";
import * as Slider from "@radix-ui/react-slider";
import { MoreHorizontal, Pause, Play, SkipForward, X } from "lucide-react";
import type { ComponentProps, RefObject } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useAudioStore } from "@/features/play-audio/audio-store";
import { useAudioPlayerController } from "./use-audio-player-controller";
import { cn } from "@/lib/utils";

export const AudioPlayer = () => {
    const isVisible = useAudioStore((state) => state.isVisible);
    const controller = useAudioPlayerController();
    return isVisible ? <AudioPlayerView {...controller} /> : null;
};


export function AudioPlayerView({ audioRef, isPlaying, isLoading, currentTime, dragging, duration, surahLabel, ayahLabel, onSliderChange, onSliderCommit, onTogglePlay, onSkipPrev, onSkipNext, onClose, }: AudioPlayerViewProps) {
    return (
        <TooltipProvider delayDuration={100}>
            <div className="fixed inset-x-0 bottom-0 z-50 flex h-16 items-center border-t bg-background px-3">
                <audio ref={audioRef} />

                <div className="absolute inset-x-0 top-0 -translate-y-1/2">
                    <Slider.Root
                        value={[currentTime]}
                        onValueChange={onSliderChange}
                        onValueCommit={onSliderCommit}
                        min={0}
                        max={duration}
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
                            <TooltipContent viewArrow className="bg-primary text-primary-foreground">
                                <p>{formatTime(currentTime / 1000)}</p>
                            </TooltipContent>
                        </Tooltip>
                    </Slider.Root>
                </div>

                <p className="hidden font-semibold md:block">Surah {surahLabel} : {ayahLabel}</p>

                <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-6">
                    <span className="w-12 text-center font-mono text-sm text-muted-foreground">{formatTime(currentTime / 1000)}</span>


                    <Button icon={MoreHorizontal} />
                    <div className="flex items-center gap-4">
                        <Button
                            icon={SkipForward}
                            onClick={onSkipPrev}
                            className="rotate-180" />
                        <Button
                            icon={isPlaying ? Pause : Play}
                            onClick={onTogglePlay} disabled={isLoading}
                            className="size-10 rounded-full bg-primary text-primary-foreground" />
                        <Button
                            icon={SkipForward}
                            onClick={onSkipNext} />
                    </div>

                    <Button icon={X} onClick={onClose} />

                    <span className="w-12 text-center font-mono text-sm text-muted-foreground">{formatTime(duration / 1000)}</span>
                </div>
            </div>
        </TooltipProvider>
    );
}

const Button = ({ icon: Icon, className, ...props }: { icon: React.ElementType } & ComponentProps<"button">) => (
    <button
        className={cn(
            "flex size-[34px] items-center justify-center rounded-full text-muted-foreground hover:bg-primary/10 active:scale-90",
            className,
        )}
        {...props}
    >
        <Icon className="size-[18px]" />
    </button>
);


export function formatTime(seconds: number) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
}


type AudioPlayerViewProps = {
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
