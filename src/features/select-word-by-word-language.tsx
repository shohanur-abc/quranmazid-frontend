import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocalStorage } from "@/hooks/use-local-storage";

// FIXME: Doesn't work as expected. 
export const SelectWordByWordLanguage = () => {
    const [wbwTranslationLang, setWbwTranslationLang] = useLocalStorage<string>("wbw-translation-lang", "bengali");

    return (
        <div className="space-y-3 flex flex-col">
            <Label className="text-base font-medium text-foreground">Word-by-word translations</Label>
            <Select value={wbwTranslationLang} onValueChange={setWbwTranslationLang}>
                <SelectTrigger className="w-full bg-muted/30 border-border/50 hover:bg-accent/50 transition-colors h-[46px]">
                    <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="bengali">Bengali</SelectItem>
                    <SelectItem value="english">English</SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
}