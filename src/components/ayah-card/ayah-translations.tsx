import { HighlightText } from "@/components/ui/highlight-text";
import { AyahTranslationDto } from "@/lib/api/model";



export interface AyahTranslationsProps {
    translations: AyahTranslationDto[];
    highlightQuery?: string;
}

export function AyahTranslations({ translations, highlightQuery }: AyahTranslationsProps) {
    return (
        <div className="space-y-4">
            {translations.map((translation) => (
                <div key={translation.id} className="space-y-1">
                    <p className="text-muted-foreground text-sm">
                        {translation.translator.toLocaleUpperCase()}
                    </p>
                    <p style={{ fontSize: "var(--translation-font-size)" }} >
                        <HighlightText text={translation.text} query={highlightQuery} />
                    </p>
                </div>
            ))}
        </div>
    );
}
