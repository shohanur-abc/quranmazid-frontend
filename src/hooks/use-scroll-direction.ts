import { useEffect, useRef, useState } from "react";

export function useScrollDirection() {
    const lastY = useRef(0);
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const currentY = window.scrollY;

            // eslint-disable-next-line @typescript-eslint/no-unused-expressions
            currentY > lastY.current
                ? setHidden(true)
                : setHidden(false);

            lastY.current = currentY;
        };

        window.addEventListener("scrollend", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scrollend", handleScroll);
        };
    }, []);

    return hidden;
}