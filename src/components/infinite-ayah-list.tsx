"use client";

import React, { ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { AyahCard, AyahCardSkeleton } from "@/components/ayah-card";
import { getAyahs } from "@/api/get-ayahs";
import { AyahDataDto } from "@/lib/api/model";
import { ayahToKeyMap, ayahToRefMap, useVirtualStore } from "@/store/virtual-store";

interface InfiniteAyahListProps {
    globalStart: number;
    globalEnd: number;
    displayTitle: ReactNode;
    initialAyahs?: AyahDataDto[];
}

export function InfiniteAyahList({
    globalStart,
    globalEnd,
    displayTitle,
    initialAyahs = [],
}: InfiniteAyahListProps) {
    const totalAyahs = globalEnd - globalStart + 1;
    const listRef = useRef<HTMLDivElement>(null);
    const [highlightQuery, setHighlightQuery] = useState<string | undefined>(undefined);

    const { data: allAyahs = [], isLoading, isError } = useQuery({
        queryKey: ["ayahs", globalStart, globalEnd],
        queryFn: () => getAyahs(globalStart, globalEnd),
        // initialData: initialAyahs.length > 0 ? initialAyahs : undefined,
        staleTime: Infinity,
    });

    useEffect(() => {
        ayahToKeyMap.clear();
        allAyahs.forEach((ayah, index) => {
            ayahToKeyMap.set(ayah.id, index);
        });
    }, [allAyahs]);

    const [scrollMargin, setScrollMargin] = useState(0);

    useLayoutEffect(() => {
        if (listRef.current) {
            setScrollMargin(listRef.current.offsetTop);
        }
    }, []);

    const virtualizer = useWindowVirtualizer({
        count: allAyahs.length,
        estimateSize: () => 300,
        overscan: 10,
        scrollMargin,
    });

    const setVirtualizer = useVirtualStore((s) => s.setVirtualizer);

    useEffect(() => {
        setVirtualizer(virtualizer);
    }, [virtualizer, setVirtualizer]);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const scrollTo = params.get("scrollTo");
        const query = params.get("q");

        if (query) setHighlightQuery(query);

        if (scrollTo && allAyahs.length > 0) {
            const targetIndex = parseInt(scrollTo, 10) - globalStart;

            if (targetIndex >= 0 && targetIndex < totalAyahs) {
                setTimeout(() => {
                    virtualizer.scrollToIndex(targetIndex, { align: "center" });
                }, 100);
            }
        }
    }, [allAyahs.length, globalStart, totalAyahs, virtualizer]);

    if (isLoading) {
        return (
            <div className="flex flex-col gap-8 max-w-4xl mx-auto w-full p-4 relative">
                <div className="text-3xl font-bold text-center mb-6 font-uthmani">
                    {displayTitle}
                </div>
                {Array.from({ length: 3 }).map((_, index) => (
                    <AyahCardSkeleton key={`ayah-skeleton-initial-${index}`} />
                ))}
            </div>
        );
    }

    if (isError) {
        return (
            <div className="text-center py-10 text-red-500">
                Error loading data. Please try again.
            </div>
        );
    }

    return (
        <div ref={listRef} className="flex flex-col max-w-4xl mx-auto w-full relative">
            {displayTitle}
            <ol
                style={{
                    height: `${virtualizer.getTotalSize()}px`,
                    width: "100%",
                    position: "relative",
                }}
            >
                {virtualizer.getVirtualItems().map((virtualItem) => {
                    const ayah = allAyahs[virtualItem.index];

                    return (
                        <li
                            id={ayah?.id}
                            key={virtualItem.key}
                            data-index={virtualItem.index}
                            ref={(el) => {
                                if (el) ayahToRefMap.set(ayah?.id, el);
                                else ayahToRefMap.delete(ayah?.id);
                                virtualizer.measureElement(el);
                            }}
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                transform: `translateY(${virtualItem.start - virtualizer.options.scrollMargin}px)`,
                                paddingBottom: "2rem",
                            }}
                        >
                            {ayah ? (
                                <AyahCard
                                    ayahKey={ayah.id}
                                    arabicText={ayah.arabicText}
                                    words={ayah.words}
                                    translations={ayah.translations}
                                    verseNumber={ayah.ayahNumber}
                                    highlightQuery={highlightQuery}
                                />
                            ) : (
                                <AyahCardSkeleton />
                            )}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}