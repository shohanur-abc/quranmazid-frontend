import { cache } from "react";

import { resolveSlug } from "@/api/resolve-slug";
import { SITE_NAME } from "@/lib/seo";

type ResolvedSlug = Awaited<ReturnType<typeof resolveSlug>>;

export const getResolvedSlug = cache(async (slug: string[]) => resolveSlug(slug));

export function getRouteMeta(resolved: ResolvedSlug) {
    if (!resolved) {
        return null;
    }

    const { routeType, index, typeData } = resolved;

    if (routeType === "surah") {
        const transliteration = typeData.nameTransliteration ?? `Surah ${index}`;
        const arabicName = typeData.nameArabic ? ` (${typeData.nameArabic})` : "";
        const meaning = typeData.nameMeaning ? ` — ${typeData.nameMeaning}` : "";

        return {
            routeType,
            index,
            title: `${transliteration}${arabicName}`,
            description: `Read ${transliteration}${meaning} with Arabic text, translation, and navigation support on ${SITE_NAME}.`,
        };
    }

    const label = routeType.charAt(0).toUpperCase() + routeType.slice(1);
    return {
        routeType,
        index,
        title: `${label} ${index}`,
        description: `Read and explore ${label} ${index} in the Quran with Arabic text and translations on ${SITE_NAME}.`,
    };
}
