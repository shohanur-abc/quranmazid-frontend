"use client";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryProvider } from "@/components/query-provider";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import { initUserPreferencesEffects } from "@/store/user-preferences.store";

initUserPreferencesEffects();
export const Provider = ({ children }: { children: React.ReactNode }) => {
    return (
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <QueryProvider>
                <TooltipProvider>
                    {children}
                    <Toaster position="top-right" />
                </TooltipProvider>
            </QueryProvider>
        </ThemeProvider>
    );
}