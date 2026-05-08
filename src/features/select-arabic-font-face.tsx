import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useEffect } from "react";

export const SelectArabicFontFace = () => {
    const [arabicFontFace, setArabicFontFace] = useLocalStorage<string>("arabic-font", "uthmani");
    useEffect(() => {
        document.documentElement.setAttribute("data-arabic-font", arabicFontFace);
    }, [arabicFontFace]);
    return (
        <div className="space-y-3 flex flex-col">
            <Label className="text-sm font-medium">Arabic Font Face</Label>
            <Select value={arabicFontFace} onValueChange={setArabicFontFace}>
                <SelectTrigger className="w-full bg-background border-border hover:bg-accent transition-colors">
                    <SelectValue placeholder="Select a font face" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="uthmani">Uthmani</SelectItem>
                    <SelectItem value="amiri">Amiri Quran</SelectItem>
                    <SelectItem value="cairo">Cairo</SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
}