
import { AudioPlayer } from "@/components/audio-player";
import { LeftSidebar } from "@/components/layout/left-sidebar";
import { RightSidebar } from "@/components/layout/right-sidebar";
import { SiteHeader } from "@/components/layout/site-header";
import { cacheLife } from "next/cache";
import { Suspense } from "react";

export default async function Book({ children }: { children: React.ReactNode; }) {
    "use cache"
    cacheLife('max')

    return (
        <div className="flex flex-col min-h-screen">
            <Suspense fallback={<div style={{ height: "var(--header-height)" }} />}>
                <SiteHeader style={{ height: "var(--header-height)" }} />
            </Suspense>

            <div className="flex flex-1">
                <aside
                    style={{ height: 'var(--sidebar-height)' }}
                    className="hidden @3xl:flex w-80 flex-col border-r border-border/5 shrink-0 sticky top-(--header-height) overflow-y-auto"
                >
                    <Suspense fallback={<div className="h-full w-full" />}>
                        <LeftSidebar />
                    </Suspense>
                </aside>

                <div className="flex-1 w-full justify-center">
                    <Suspense>{children}</Suspense>
                </div>

                <aside
                    style={{ height: 'var(--sidebar-height)' }}
                    className="hidden @7xl:flex w-80 flex-col border-l border-border/5 shrink-0 sticky top-(--header-height) overflow-y-auto scrollbar-none"
                >
                    {/* <Suspense fallback={<div className="h-full w-full" />}> */}
                    <RightSidebar />
                    {/* </Suspense> */}
                </aside>
            </div>

            <AudioPlayer />
        </div>
    );
}
