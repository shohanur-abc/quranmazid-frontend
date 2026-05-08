import { RefObject, useEffect } from "react";

export function usePersistentScroll(ref: RefObject<HTMLElement | null>, key: string) {
    useEffect(() => {
        const el = ref.current;

        if (!el) return;

        const saved = sessionStorage.getItem(key);

        if (saved) {
            el.scrollTo({ top: Number(saved), behavior: "auto" });
        }

        const handleScroll = () => {
            sessionStorage.setItem(key, String(el.scrollTop));
        };

        el.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            el.removeEventListener("scrollend", handleScroll);
        };
    }, [ref, key]);
}
