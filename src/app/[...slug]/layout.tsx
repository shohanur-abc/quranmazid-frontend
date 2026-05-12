
import { AudioPlayer } from "@/features/play-audio";
import { LeftSidebar } from "@/components/layout/left-sidebar";
import { RightSidebar } from "@/components/layout/right-sidebar";
import { cacheLife } from "next/cache";
import { Suspense } from "react";
import { SiteHeader } from "@/components/layout/site-header";

export default async function Book({ children }: { children: React.ReactNode }) {
    "use cache: remote"
    cacheLife('max')

    return (
        <div className="flex flex-col min-h-screen">
            <Suspense><SiteHeader /></Suspense>
            <div className="flex flex-1">
                <aside className="h-(--sidebar-height) hidden @3xl:flex w-80 flex-col border-r border-border/5 shrink-0 sticky top-(--header-height) overflow-y-auto"
                >
                    <Suspense fallback={<div className="h-full w-full" />}>
                        <LeftSidebar />
                    </Suspense>
                </aside>

                <div className="flex-1 w-full justify-center">
                    <Suspense>{children}</Suspense>
                </div>
                <aside
                    className="h-(--sidebar-height) hidden @7xl:flex w-80 flex-col border-l border-border/5 shrink-0 sticky top-(--header-height) overflow-y-auto scrollbar-none"
                >
                    <RightSidebar />
                </aside>
            </div>

            <AudioPlayer />
        </div>
    );
}
