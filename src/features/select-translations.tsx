import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { ChevronRight } from "lucide-react";

export const SelectTranslationLanguage = () => {
    const [selectedTranslations, setSelectedTranslations] = useLocalStorage<string[]>("selected-translations", ["bengali"]);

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
                            setSelectedTranslations((prev) => checked ? [...prev, "bengali"] : prev.filter((t) => t !== "bengali"));
                        }}
                    >
                        Bengali
                    </DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem
                        checked={selectedTranslations.includes("english")}
                        onCheckedChange={(checked) => {
                            setSelectedTranslations((prev) => checked ? [...prev, "english"] : prev.filter((t) => t !== "english"));
                        }}
                    >
                        English
                    </DropdownMenuCheckboxItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}