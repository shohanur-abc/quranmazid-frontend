import { useUserPreferencesStore } from "@/store/user-preferences.store";
import { setViewMode } from "./timingEngine";

export const initAudioEffects = () => {
    if (typeof document === "undefined") return () => { };

    const unsubscribe = useUserPreferencesStore.subscribe(
        (state) => state.showWordByWord,
        (showWordByWord) => {
            setViewMode(showWordByWord ? "word" : "verse");
        },
        { fireImmediately: true }
    );

    return () => {
        unsubscribe();
    };
};
