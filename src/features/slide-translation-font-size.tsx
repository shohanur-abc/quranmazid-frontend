import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useUserPreferencesStore } from "@/store/user-preferences.store";
import { useState } from "react";

export const TranslationFontSizeSlider = () => {
    const translationFontSize = useUserPreferencesStore((state) => state.translationFontSize);
    const setTranslationFontSize = useUserPreferencesStore((state) => state.setTranslationFontSize);
    const [value, setValue] = useState(translationFontSize);


    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <Label className="text-sm font-medium">Translation Font Size</Label>
                <span className="text-primary text-sm font-medium">{value}px</span>
            </div>
            <Slider
                value={[value]}
                min={14}
                max={44}
                step={1}
                onValueChange={(val) => setValue(val[0])}
                onValueCommit={(val) => setTranslationFontSize(val[0])}
            />
        </div>
    );
}