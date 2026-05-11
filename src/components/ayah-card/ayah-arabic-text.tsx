"use client";

import * as React from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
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
                words.map((word, index) => {
                    if (wordByWord) {
                        return (
                            <li ref={(el) => registerWord(word.id, el)} id={word.id} key={word.id} onClick={() => playWordPronunciation(word.id)}>
                                {word.text}
                                {word.tooltip && (
                                    <span>{word.tooltip}</span>
                                )}
                            </li>
                        );
                    }

                    return (
                        <React.Fragment key={word.id}>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <li ref={(el) => registerWord(word.id, el)} id={word.id} onClick={() => playWordPronunciation(word.id)}>
                                        {word.text}
                                    </li>
                                </TooltipTrigger>
                                <TooltipContent>{word.tooltip}</TooltipContent>
                            </Tooltip>
                            {index < words.length - 1 ? " " : null}
                        </React.Fragment>
                    );
                })
            ) : (
                arabicText
            )}
        </ul>
    );
}
