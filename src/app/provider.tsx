"use client";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryProvider } from "@/components/query-provider";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import { initUserPreferencesEffects } from "@/store/user-preferences.store";
import { initAudioEffects } from "@/store/audio-store/init";
import { useEffect } from "react";

initUserPreferencesEffects();
initAudioEffects();
export const Provider = ({ children }: { children: React.ReactNode }) => {
    return (
        <QueryProvider>
            <TooltipProvider>
                {children}
                <Toaster position="top-right" />
            </TooltipProvider>
        </QueryProvider>
    );
}