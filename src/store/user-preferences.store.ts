import { ArabicFontFace, TranslationType } from "@/types"
import { create } from "zustand"
import { persist, subscribeWithSelector } from "zustand/middleware"


type UserPreferencesState = {
    arabicFontFace: ArabicFontFace
    translations: TranslationType[]
    arabicFontSize: number
    translationFontSize: number
    tafsirs: string[]
    showWordByWord: boolean
    theme: "light" | "dark" | "system"

    setArabicFontFace: (fontFace: ArabicFontFace) => void
    setTranslations: (translations: TranslationType[]) => void
    setArabicFontSize: (size: number) => void
    setTranslationFontSize: (size: number) => void
    setTafsirs: (tafsirs: string[]) => void
    setShowWordByWord: (show: boolean) => void
    setTheme: (theme: "light" | "dark" | "system") => void
}

export const useUserPreferencesStore = create<UserPreferencesState>()(
    subscribeWithSelector(
        persist(
            (set) => ({
                arabicFontFace: "uthmani",
                translations: ["english"],
                arabicFontSize: 24,
                translationFontSize: 14,
                tafsirs: [],
                showWordByWord: false,
                theme: "system",

                setArabicFontFace: (fontFace) => set({ arabicFontFace: fontFace }),
                setTranslations: (translations) => set({ translations }),
                setArabicFontSize: (size) => set({ arabicFontSize: size }),
                setTranslationFontSize: (size) => set({ translationFontSize: size }),
                setTafsirs: (tafsirs) => set({ tafsirs }),
                setShowWordByWord: (show) => set({ showWordByWord: show }),
                setTheme: (theme) => set({ theme }),
            }),
            {
                name: "user-preferences",
            }
        )
    )
)

export const initUserPreferencesEffects = () => {
    if (typeof document === "undefined") return () => { }

    const unsubArabicFontFace = useUserPreferencesStore.subscribe(
        (state) => state.arabicFontFace,
        (fontFace) => {
            document.documentElement.setAttribute("data-arabic-font", fontFace);
        },
        { fireImmediately: true }
    );

    const unsubArabicFontSize = useUserPreferencesStore.subscribe(
        (state) => state.arabicFontSize,
        (size) => {
            document.documentElement.style.setProperty("--arabic-font-size", `${size}px`)
        },
        { fireImmediately: true }
    )

    const unsubTranslation = useUserPreferencesStore.subscribe(
        (state) => state.translationFontSize,
        (size) => {
            document.documentElement.style.setProperty("--translation-font-size", `${size}px`)
        },
        { fireImmediately: true }
    )

    const unsubTheme = useUserPreferencesStore.subscribe(
        (state) => state.theme,
        (theme) => {
            document.documentElement.setAttribute("data-theme", theme)
        },
        { fireImmediately: true }
    )

    return () => {
        unsubArabicFontFace()
        unsubArabicFontSize()
        unsubTranslation()
        unsubTheme()
    }
}
