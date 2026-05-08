import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useUserPreferencesStore } from "@/store/user-preferences.store";

export const EnableWordByWordView = () => {
    const showWordByWord = useUserPreferencesStore((state) => state.showWordByWord)
    const setShowWordByWord = useUserPreferencesStore((state) => state.setShowWordByWord)

    return (
        <div className="flex items-center justify-between">
            <Label className="text-base font-medium text-foreground cursor-pointer" htmlFor="show-wbw-toggle">Show by words</Label>
            <Switch id="show-wbw-toggle" checked={showWordByWord} onCheckedChange={setShowWordByWord} />
        </div>
    );
}