"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { playWordPronunciation } from "@/features/play-word-pronunciation";
import { registerWord } from "@/store/audio-store/domManager";

export type AyahWord = {
    id: string;
    text: string;
    tooltip?: React.ReactNode;
    highlighted?: boolean;
    onClick?: () => void;
};

export interface AyahArabicTextProps {
    words?: AyahWord[];
    arabicText?: string;
    wordByWord?: boolean;
}

export function AyahArabicText({
    words,
    arabicText,
    wordByWord = false,
}: AyahArabicTextProps) {
    if (!wordByWord) {
        return (
            <p
                dir="rtl"
                className="mb-5 text-right font-arabic leading-loose"
                style={{ fontSize: "var(--arabic-font-size)" }}
                data-word-by-word="false"
            >
                {arabicText ?? words?.map((word) => word.text).join(" ")}
            </p>
        );
    }

    return (
        <ul
            dir="rtl"
            className={cn(
                "mb-5 text-right font-arabic",
                wordByWord ? "flex flex-wrap gap-x-2 leading-normal" : "leading-loose"
            )}
            style={{ fontSize: "var(--arabic-font-size)" }}
            data-word-by-word={wordByWord}
        >
            {words?.length ? (
                words.map((word) => (
                    <li ref={(el) => registerWord(word.id, el)} id={word.id} key={word.id} onClick={() => playWordPronunciation(word.id)}>
                        {word.text}
                        {word.tooltip && (
                            <span>{word.tooltip}</span>
                        )}
                    </li>
                ))
            ) : (
                arabicText
            )}
        </ul>
    );
}
