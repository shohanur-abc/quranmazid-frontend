import { RefObject, useEffect } from "react";

export function useCssVar(
    ref: RefObject<HTMLElement | null>,
    key: string,
    value: string
) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        el.style.setProperty(key, value);
    }, [ref, key, value]);
}