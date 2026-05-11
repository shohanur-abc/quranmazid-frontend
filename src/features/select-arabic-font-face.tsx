import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useUserPreferencesStore } from "@/store/user-preferences.store";

export const SelectArabicFontFace = () => {
    const arabicFontFace = useUserPreferencesStore((state) => state.arabicFontFace)
    const setArabicFontFace = useUserPreferencesStore((state) => state.setArabicFontFace)
    return (
        <div className="space-y-3 flex flex-col">
            <Label className="text-sm font-medium">Arabic Font Face</Label>
            <Select value={arabicFontFace} onValueChange={setArabicFontFace}>
                <SelectTrigger className="w-full bg-background border-border hover:bg-accent transition-colors">
                    <SelectValue placeholder="Select a font face" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectItem value="uthmani">Uthmani</SelectItem>
                        <SelectItem value="amiri">Amiri Quran</SelectItem>
                        <SelectItem value="cairo">Cairo</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
    );
}