import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { useUserPreferencesStore } from "@/store/user-preferences.store";
import { TranslationType } from "@/types";
import { ChevronRight } from "lucide-react";


export const SelectTranslationLanguage = () => {
    const selectedTranslations = useUserPreferencesStore((state) => state.translations);
    const setSelectedTranslations = useUserPreferencesStore((state) => state.setTranslations);

    const toggleTranslation = (translation: TranslationType, checked: boolean) => {
        const nextTranslations = checked
            ? Array.from(new Set([...selectedTranslations, translation]))
            : selectedTranslations.filter((item) => item !== translation);

        setSelectedTranslations(nextTranslations);
    };

    return (
        <div className="space-y-3 flex flex-col">
            <Label className="text-base font-medium text-foreground">Translations</Label>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <div className="flex items-center justify-between w-full px-4 py-3 bg-muted/30 border border-border/50 rounded-md cursor-pointer hover:bg-accent/50 transition-colors">
                        <span className="text-sm font-medium text-foreground">
                            {selectedTranslations.length === 0
                                ? "None Selected"
                                : selectedTranslations.length === 1
                                    ? selectedTranslations[0].charAt(0).toUpperCase() + selectedTranslations[0].slice(1)
                                    : "Multiple Selected"}
                        </span>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[--radix-dropdown-menu-trigger-width]" align="start">
                    <DropdownMenuCheckboxItem
                        checked={selectedTranslations.includes("bengali")}
                        onCheckedChange={(checked) => {
                            toggleTranslation("bengali", Boolean(checked));
                        }}
                    >
                        Bengali
                    </DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem
                        checked={selectedTranslations.includes("english")}
                        onCheckedChange={(checked) => {
                            toggleTranslation("english", Boolean(checked));
                        }}
                    >
                        English
                    </DropdownMenuCheckboxItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}