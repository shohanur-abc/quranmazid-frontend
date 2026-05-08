import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useLocalStorage } from "@/hooks/use-local-storage";

export const EnableWordByWordView = () => {
    const [showWordByWord, setShowWordByWord] = useLocalStorage<boolean>("show-word-by-word", true);

    return (
        <div className="flex items-center justify-between">
            <Label className="text-base font-medium text-foreground cursor-pointer" htmlFor="show-wbw-toggle">Show by words</Label>
            <Switch id="show-wbw-toggle" checked={showWordByWord} onCheckedChange={setShowWordByWord} />
        </div>
    );
}