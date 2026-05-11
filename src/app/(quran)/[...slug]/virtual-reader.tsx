"use client";
import { AyahCard, AyahCardSkeleton } from '@/components/ayah-card';
import { AyahDataDto } from '@/lib/api/model';
import { ayahToRefMap } from '@/store/virtual-store';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { useLayoutEffect, useRef, useState } from 'react';

// FIXME: 
export function Reader({ allAyahs }: { allAyahs: AyahDataDto[] }) {
    const parentRef = useRef<HTMLDivElement | null>(null);

    const [scrollMargin, setScrollMargin] = useState(0);

    useLayoutEffect(() => {
        if (parentRef.current) {
            setScrollMargin(parentRef.current.offsetTop);
        }
    }, []);

    const virtualizer = useWindowVirtualizer({
        count: allAyahs.length,
        estimateSize: () => 300,
        overscan: 10,
        scrollMargin,
        // measureElement: (element) => element.getBoundingClientRect().height,
    });

    return (
        <>
            {/* The scrollable element for  list */}
            <div ref={parentRef} className="flex flex-col max-w-4xl mx-auto w-full relative">
                {/* The large inner element to hold all of the items */}
                <ol
                    className='w-full relative'
                    style={{ height: `${virtualizer.getTotalSize()}px`, }}
                >
                    {/* Only the visible items in the virtualizer, manually positioned to be in view */}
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
                                className='absolute top-0 left-0 w-full'
                                style={{ transform: `translateY(${virtualItem.start - virtualizer.options.scrollMargin}px)`, }}>
                                {ayah ? (
                                    <AyahCard
                                        ayahKey={ayah.id}
                                        arabicText={ayah.arabicText}
                                        words={ayah.words}
                                        translations={ayah.translations}
                                        verseNumber={ayah.ayahNumber}
                                    // highlightQuery={highlightQuery}
                                    />
                                ) : (
                                    <AyahCardSkeleton />
                                )}
                            </li>
                        )
                    })}
                </ol>
            </div>
        </>
    )
}