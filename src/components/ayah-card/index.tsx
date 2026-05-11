"use client";

import { memo, useMemo } from "react";
import { AyahActionsMobile } from "./ayah-actions-mobile";
import { AyahActionsDesktop } from "./ayah-actions-desktop";
import { AyahArabicText, AyahWord } from "./ayah-arabic-text";
import { AyahTranslations } from "./ayah-translations";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useUserPreferencesStore } from "@/store/user-preferences.store";
import { AyahTranslationDto } from "@/lib/api/model";

export * from "./skeleton";

export interface AyahCardProps {
    id?: string;
    ayahKey: string;
    arabicText?: string;
    words?: AyahWord[];
    verseNumber?: string | number;
    translations: AyahTranslationDto[];
    desktopActions?: boolean;
    mobileActions?: boolean;

    highlightQuery?: string;
}


export const AyahCard = memo(function AyahCard({
    id,
    ayahKey,
    arabicText,
    words,
    translations,
    desktopActions = true,
    mobileActions = true,
    highlightQuery,
}: AyahCardProps) {
    const showWordByWord = useUserPreferencesStore((state) => state.showWordByWord)
    const selectedTranslations = useUserPreferencesStore((state) => state.translations);
    const [wbwTranslationLang] = useLocalStorage<string>("wbw-translation-lang", "bengali");

    const filteredTranslations = useMemo(() => translations.filter((translation) => {
        const languageKey = translation.language === "bn"
            ? "bengali"
            : translation.language === "en"
                ? "english"
                : null;

        return languageKey ? selectedTranslations.includes(languageKey) : true;
    }), [translations, selectedTranslations]);

    // Add WbW translations to the words
    type WordTranslation = {
        translation_id?: number;
        text?: string;
    };

    type AyahWordWithTranslations = AyahWord & {
        translations?: WordTranslation[];
    };

    const mappedWords = useMemo(() => words?.map((word) => {
        const wordWithTranslations = word as AyahWordWithTranslations;
        const wbw = wordWithTranslations.translations?.find((translation) => {
            if (typeof translation.translation_id !== "number") return false;

            const isBengali = wbwTranslationLang === "bengali" && translation.translation_id === 161;
            const isEnglish = wbwTranslationLang === "english" && translation.translation_id === 20;

            return isBengali || isEnglish;
        });

        return {
            ...word,
            tooltip: wbw?.text ?? word.tooltip,
        };
    }), [words, wbwTranslationLang]);

    return (
        <div
            // id={id ?? `ayah-card-${ayahKey}`}
            className="overflow-hidden border-b py-10 px-8 transition-colors duration-200 relative"

        >
            <div className="flex items-center justify-between">
                <p className="font-semibold text-primary @3xl:pl-2">
                    {ayahKey}
                </p>

                {mobileActions && (
                    <AyahActionsMobile
                        verseKey={ayahKey}
                        className="@3xl:hidden flex items-center gap-3"
                    />
                )}
            </div>

            <div className="grid grid-cols-1 gap-7 pt-3 @3xl:grid-cols-[auto_1fr]">

                {desktopActions && (
                    <AyahActionsDesktop
                        verseKey={ayahKey}
                        className="@max-3xl:hidden flex flex-col items-center gap-2"
                    />
                )}

                <div >
                    <AyahArabicText
                        words={mappedWords || words}
                        arabicText={arabicText}
                        wordByWord={showWordByWord}
                    />

                    <AyahTranslations translations={filteredTranslations} highlightQuery={highlightQuery} />
                </div>
            </div>
        </div>
    );
});
