"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Ellipsis } from "lucide-react";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger, } from "@/components/ui/drawer";
import { ayahActions } from "./actions";
import { useAudioStore } from "@/features/play-audio/audio-store";



type AyahActionsMobileProps = React.ComponentProps<"div"> & {
    verseKey: string;
};

export function AyahActionsMobile({ verseKey, ...props }: AyahActionsMobileProps) {
    const requestPlay = useAudioStore((state) => state.requestPlay);
    const isLoading = useAudioStore((state) => state.isLoading);

    const handleAction = (id: string) => {
        if (id === "play") {
            requestPlay(verseKey);
        }
    };

    return (
        <div {...props} >
            <Drawer>
                <DrawerTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="Open ayah actions">
                        <Ellipsis className="size-5" strokeWidth={2.5} />
                        <span className="sr-only">Open ayah actions</span>
                    </Button>
                </DrawerTrigger>
                <DrawerContent>
                    <DrawerHeader className="sr-only">
                        <DrawerTitle>Ayah actions</DrawerTitle>
                        <DrawerDescription>Ayah actions menu</DrawerDescription>
                    </DrawerHeader>

                    <div className="space-y-0 pb-8 pt-4">
                        {ayahActions.map((action) => (
                            <Button
                                key={action.label}
                                variant="ghost"
                                onClick={() => handleAction(action.id)}
                                disabled={action.disabled || (action.id === "play" && isLoading)}
                                className="flex w-full items-center justify-start gap-4 rounded-none px-4 py-2 hover:bg-transparent "
                            >
                                <span className="shrink-0">{action.icon}</span>
                                <span>{action.label}</span>
                            </Button>
                        ))}
                    </div>
                </DrawerContent>
            </Drawer>
        </div>
    );
}
