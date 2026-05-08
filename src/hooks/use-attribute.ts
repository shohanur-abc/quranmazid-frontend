import { useEffect, RefObject } from "react";

export function useAttribute(
    ref: RefObject<HTMLElement | null>,
    name: string,
    value: string | number | boolean | null | undefined
) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        if (value === null || value === undefined) {
            el.removeAttribute(name);
        } else {
            el.setAttribute(name, String(value));
        }
    }, [ref, name, value]);
}