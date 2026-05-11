import { useCallback, useEffect, useRef } from "react";

type UseActiveVerseTrackerParams = {
    virtualAyah: (ayahId: string) => HTMLLIElement | null;
    scrollToAyah?: (key: string) => void;
    onAyahElementReady?: (verseKey: string, el: HTMLLIElement | null) => void;
    staleVirtualAyah: React.MutableRefObject<HTMLLIElement | null>;
};

export function useActiveVerseTracker({
    virtualAyah,
    scrollToAyah,
    onAyahElementReady,
    staleVirtualAyah,
}: UseActiveVerseTrackerParams) {
    const rafRef = useRef<number | null>(null);

    const activateVerse = useCallback((verseKey: string) => {
        scrollToAyah?.(verseKey);

        if (rafRef.current !== null) {
            cancelAnimationFrame(rafRef.current);
        }

        let frames = 0;
        const MAX_FRAMES = 90;

        const waitForElement = () => {
            const el = virtualAyah(verseKey);

            if (el) {
                staleVirtualAyah.current?.removeAttribute("data-verse-active");
                el.dataset.verseActive = "true";
                staleVirtualAyah.current = el;
                onAyahElementReady?.(verseKey, el);
                rafRef.current = null;
                return;
            }

            frames += 1;
            if (frames > MAX_FRAMES) {
                rafRef.current = null;
                return;
            }

            rafRef.current = requestAnimationFrame(waitForElement);
        };

        rafRef.current = requestAnimationFrame(waitForElement);
    }, [onAyahElementReady, scrollToAyah, staleVirtualAyah, virtualAyah]);

    useEffect(() => {
        return () => {
            if (rafRef.current !== null) {
                cancelAnimationFrame(rafRef.current);
            }
        };
    }, []);

    return { activateVerse };
}
