"use client";
import { AyahCard, AyahCardSkeleton } from '@/components/ayah-card';
import { AyahDataDto } from '@/lib/api/model';
import { ayahToKeyMap, ayahToRefMap, useVirtualStore } from '@/features/play-audio/virtual-store';
import { VirtualItem, Virtualizer, useWindowVirtualizer } from '@tanstack/react-virtual';
import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';

const HEADER_SCROLL_PADDING = 64;

type RowProps = {
    ayah: AyahDataDto | undefined;
    virtualItem: VirtualItem;
    virtualizer: Virtualizer<Window, Element>;
    highlightQuery?: string;
};

const VirtualAyahRow = memo(function VirtualAyahRow({
    ayah,
    virtualItem,
    virtualizer,
    highlightQuery,
}: RowProps) {
    const setMeasuredElement = useCallback((el: HTMLLIElement | null) => {
        if (ayah) {
            if (el) ayahToRefMap.set(ayah.id, el);
            else ayahToRefMap.delete(ayah.id);
        }
        virtualizer.measureElement(el);
    }, [ayah, virtualizer]);

    return (
        <li
            id={ayah?.id}
            data-ayah-id={ayah?.id}
            data-index={virtualItem.index}
            ref={setMeasuredElement}
            className='absolute top-0 left-0 w-full'
            style={{
                contain: "layout style paint",
                transform: `translateY(${virtualItem.start - virtualizer.options.scrollMargin}px)`,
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
});

export function Reader({ allAyahs }: { allAyahs: AyahDataDto[] }) {
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const [scrollMargin, setScrollMargin] = useState(0);
    const setVirtualizer = useVirtualStore((s) => s.setVirtualizer);

    useEffect(() => {
        ayahToKeyMap.clear();
        allAyahs.forEach((ayah, index) => {
            ayahToKeyMap.set(ayah.id, index);
            ayahToKeyMap.set(`s${ayah.surahNumber}a${ayah.ayahNumber}`, index);
        });
        return () => {
            ayahToRefMap.clear();
        };
    }, [allAyahs]);

    useLayoutEffect(() => {
        const updateScrollMargin = () => {
            if (!wrapperRef.current) return;
            const top = wrapperRef.current.getBoundingClientRect().top + window.scrollY;
            setScrollMargin(Math.round(top));
        };
        updateScrollMargin();
        window.addEventListener("resize", updateScrollMargin, { passive: true });
        return () => window.removeEventListener("resize", updateScrollMargin);
    }, [allAyahs.length]);

    const virtualizer = useWindowVirtualizer({
        count: allAyahs.length,
        estimateSize: () => 300,
        overscan: 3,
        scrollMargin,
        scrollPaddingStart: HEADER_SCROLL_PADDING,
        useAnimationFrameWithResizeObserver: true,
        useScrollendEvent: true,
        useFlushSync: false,
        getItemKey: (index) => allAyahs[index]?.id ?? index,
    });

    useEffect(() => {
        setVirtualizer(virtualizer);
    }, [setVirtualizer, virtualizer]);

    const searchParams = useSearchParams();

    const scrollTo = searchParams.get("scrollTo");
    const highlightQuery = searchParams.get("q") ?? undefined;

    useEffect(() => {
        if (!scrollTo || allAyahs.length === 0) return;
        const [surahNumber, ayahNumber] = scrollTo.split(":").map(Number);
        if (!Number.isFinite(surahNumber) || !Number.isFinite(ayahNumber)) return;

        const ayahId = `s${surahNumber}a${ayahNumber}`;
        const index = ayahToKeyMap.get(ayahId);
        if (index !== undefined) {
            requestAnimationFrame(() => {
                virtualizer.scrollToIndex(index, { align: "center", behavior: "smooth" });
            });
        }
    }, [allAyahs.length, scrollTo, virtualizer]);

    return (
        <>
            {/* The scrollable element for  list */}
            <div ref={wrapperRef} className="flex flex-col max-w-5xl mx-auto w-full relative">
                {/* The large inner element to hold all of the items */}
                <ol
                    className='w-full relative'
                    style={{ height: `${virtualizer.getTotalSize()}px`, }}
                >
                    {/* Only the visible items in the virtualizer, manually positioned to be in view */}
                    {virtualizer.getVirtualItems().map((virtualItem) => {
                        const ayah = allAyahs[virtualItem.index];
                        return (
                            <VirtualAyahRow
                                key={virtualItem.key}
                                ayah={ayah}
                                virtualItem={virtualItem}
                                virtualizer={virtualizer}
                                highlightQuery={highlightQuery}
                            />
                        )
                    })}
                </ol>
            </div>
        </>
    )
}
