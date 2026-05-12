/* eslint-disable @typescript-eslint/no-unused-expressions */
"use client";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryProvider } from "@/components/query-provider";
import { Toaster } from "@/components/ui/sonner";
import { initUserPreferencesEffects } from "@/store/user-preferences.store";

initUserPreferencesEffects();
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
