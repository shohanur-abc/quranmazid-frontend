import { usePersistentScroll } from "@/hooks/use-persistent-scroll";
import { useRef } from "react";


/**
 * A wrapper div that persists its scroll position.
 *
 * ⚠️ Requirements:
 * - Must have a fixed height (e.g. h-screen, h-96)
 * - Must have overflow-y-auto or overflow-y-scroll
 */
export function PersistentScrollWrapper({ scrollKey, children, ...props }: React.HTMLAttributes<HTMLDivElement> & { scrollKey: string }) {
    const ref = useRef<HTMLDivElement>(null);
    usePersistentScroll(ref, scrollKey);

    return (
        <div ref={ref}{...props}>{children}</div>
    );
}