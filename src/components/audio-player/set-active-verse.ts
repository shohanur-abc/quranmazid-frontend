import type { MutableRefObject } from "react";

let raf: number | null = null;

export function setActiveVerse(
    idx: string,
    getEl: (ayahId: string) => HTMLLIElement | null,
    prevRef: MutableRefObject<HTMLLIElement | null>,
    scroll?: (key: string) => void,
    onAyahElementReady?: (verseKey: string, el: HTMLLIElement | null) => void,
) {
    scroll?.(idx);

    if (raf !== null) cancelAnimationFrame(raf);

    let frames = 0;
    const MAX_FRAMES = 90;

    const waitForElement = () => {
        const el = getEl(idx);

        if (el) {
            prevRef.current?.removeAttribute("data-verse-active");
            el.dataset.verseActive = "true";
            prevRef.current = el;
            onAyahElementReady?.(idx, el);
            raf = null;
            return;
        }

        frames += 1;
        if (frames > MAX_FRAMES) {
            raf = null;
            return;
        }

        raf = requestAnimationFrame(waitForElement);
    };

    raf = requestAnimationFrame(waitForElement);
}
