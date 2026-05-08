import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useEffect, useState } from "react";

export const ArabicFontSizeSlider = () => {
    const [arabicFontSize, setArabicFontSize] = useLocalStorage<number>("arabic-font-size", 32);
    const [value, setValue] = useState(arabicFontSize);

    useEffect(() => {
        document.documentElement.style.setProperty("--arabic-font-size", `${arabicFontSize}px`);
    }, [arabicFontSize]);

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <Label className="text-sm font-medium">Arabic Font Size</Label>
                <span className="text-primary text-sm font-medium">{value}px</span>
            </div>
            <Slider
                value={[value]}
                min={20}
                max={64}
                step={1}
                onValueChange={(val) => setValue(val[0])}
                onValueCommit={(val) => setArabicFontSize(val[0])}
            />
        </div>
    );
}