"use client";

import * as React from "react";
import { Ellipsis } from "lucide-react";
import { RailIconButton } from "./rail-icon-button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";
import { ayahActions } from "./actions";
import { useAudioStore } from "@/features/play-audio/audio-store";


type AyahActionsDesktopProps = React.ComponentProps<"div"> & {
    verseKey: string;
};

export function AyahActionsDesktop({ verseKey, ...props }: AyahActionsDesktopProps) {
    const requestPlay = useAudioStore((state) => state.requestPlay);
    const isLoading = useAudioStore((state) => state.isLoading);
    // console.log("verseKey", verseKey);
    const handleAction = (id: string) => {
        if (id === "play") {
            requestPlay(verseKey);
        }
    };

    return (
        <div {...props}>
            {ayahActions.filter(action => !action.hidden).map((action) => (
                <RailIconButton
                    key={action.label}
                    label={action.label}
                    onClick={() => handleAction(action.id)}
                    disabled={action.disabled || (action.id === "play" && isLoading)}
                >
                    {action.icon}
                </RailIconButton>
            ))}

            <DropdownMenu>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <DropdownMenuTrigger asChild>
                            <Button variant='ghost' className="rounded-full">
                                <Ellipsis className="size-4.5" />
                            </Button>
                        </DropdownMenuTrigger>
                    </TooltipTrigger>
                    <TooltipContent side="right">More</TooltipContent>
                </Tooltip>

                <DropdownMenuContent
                    align="center"
                    side="bottom"
                    className="w-40 border rounded-sm bg-background p-0 shadow-xl"
                >
                    {ayahActions.filter(action => action.hidden).map((action) => (
                        <DropdownMenuItem
                            key={action.label}
                            onClick={() => handleAction(action.id)}
                            disabled={action.disabled || (action.id === "play" && isLoading)}
                            className="flex cursor-pointer items-center gap-3 px-4 py-2 hover:rounded-none"
                        >
                            <span className="shrink-0">{action.icon}</span>
                            <span>{action.label}</span>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
