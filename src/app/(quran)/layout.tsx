"use client";
import { AudioPlayer } from "@/components/audio-player";
import { LeftSidebar } from "@/components/layout/left-sidebar";
import { RightSidebar } from "@/components/layout/right-sidebar";

export default function Book({ children }: { children: React.ReactNode; }) {

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden bg-background text-foreground">
            <div className="flex flex-1 overflow-hidden h-full">
                <aside className="hidden @3xl:flex w-80 flex-col border-r border-border/5 shrink-0 overflow-hidden">
                    <LeftSidebar />
                </aside>

                <main id="main-scroll-container" className="flex-1 overflow-y-auto relative scrollbar-thin ">
                    <div className="mx-auto max-w-4xl p-4">
                        {children}
                    </div>
                </main>

                <aside className="hidden @7xl:flex w-80 flex-col border-l border-border/5 shrink-0 overflow-hidden">
                    <RightSidebar />
                </aside>
            </div>
            <AudioPlayer />
        </div>
    );
}
