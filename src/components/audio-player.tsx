"use client";

import { useState } from "react";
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

type AudioPlayerProps = {
    surahName?: string;
    ayah?: number;

    currentTime?: number;
    duration?: number;

    playing?: boolean;
};

export function AudioPlayer({
    surahName = "An Nisa",
    ayah = 24,

    currentTime = 628,
    duration = 3549,

    playing = true,
}: AudioPlayerProps) {
    const [sliderValue, setSliderValue] = useState([currentTime]);
    const [dragging, setDragging] = useState(false);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;

        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

    return (
        <TooltipProvider delayDuration={100}>
            <div className="relative flex h-16 w-full items-center border-b px-3">
                <div className="absolute inset-x-0 top-0 -translate-y-1/2">
                    <Slider.Root
                        value={sliderValue}
                        onValueChange={(value) => {
                            setDragging(true);
                            setSliderValue(value);
                        }}
                        onValueCommit={() => {
                            setDragging(false);
                        }}
                        min={0}
                        max={duration}
                        step={1}
                        className="relative flex w-full touch-none select-none items-center"
                    >
                        <Slider.Track className="relative h-1 w-full overflow-hidden rounded-full bg-border">
                            <Slider.Range className="absolute h-full bg-primary" />
                        </Slider.Track>

                        <Tooltip open={dragging}>
                            <TooltipTrigger asChild>
                                <Slider.Thumb className="block size-3 rounded-full bg-primary outline-none ring-offset-background transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" />
                            </TooltipTrigger>

                            <TooltipContent side="top" viewArrow className="bg-primary text-primary-foreground" tooltipClassName="bg-primary fill-primary">
                                <p>{formatTime(sliderValue[0])}</p>
                            </TooltipContent>
                        </Tooltip>
                    </Slider.Root>
                </div>

                <p className="hidden text-base font-semibold md:block">
                    {surahName} : {ayah}
                </p>

                <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 md:gap-6">
                    <span className="w-12 text-center font-mono text-sm text-muted-foreground">
                        {formatTime(sliderValue[0])}
                    </span>

                    <IconButton>
                        <MoreHorizontal className="size-[18px]" />
                    </IconButton>

                    <div className="flex items-center gap-2 md:gap-4">
                        <IconButton className="rotate-180">
                            <SkipForward className="size-[18px]" />
                        </IconButton>

                        <IconButton className="size-10 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                            {playing ? (
                                <Pause className="size-5 fill-current" />
                            ) : (
                                <Play className="size-5 fill-current" />
                            )}
                        </IconButton>

                        <IconButton>
                            <SkipForward className="size-[18px]" />
                        </IconButton>
                    </div>

                    <IconButton>
                        <X className="size-[18px]" />
                    </IconButton>

                    <span className="w-12 text-center font-mono text-sm text-muted-foreground">
                        {formatTime(duration)}
                    </span>
                </div>
            </div>
        </TooltipProvider>
    );
}

type IconButtonProps = React.ComponentProps<"button">;

function IconButton({
    className,
    children,
    ...props
}: IconButtonProps) {
    return (
        <button
            aria-label="icon"
            className={[
                "flex size-[34px] min-w-[34px] items-center justify-center rounded-full text-muted-foreground transition-all active:scale-90 hover:bg-primary/10",
                className,
            ]
                .filter(Boolean)
                .join(" ")}
            {...props}
        >
            {children}
        </button>
    );
}