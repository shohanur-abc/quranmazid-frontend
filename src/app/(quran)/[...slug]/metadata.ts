import { resolveSlug } from "@/api/resolve-slug";
import { SITE_NAME } from "@/lib/seo";
import { Metadata } from "next";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const resolved = await resolveSlug(slug);

    if (!resolved) {
        return {
            title: 'Not Found',
            description: 'The requested page was not found.',
        };
    }

    const { routeType, index, typeData } = resolved;
    let title = '';
    let description = '';

    if (routeType === 'surah') {
        const transliteration = typeData.nameTransliteration ?? `Surah ${index}`;
        const arabicName = typeData.nameArabic ? ` (${typeData.nameArabic})` : '';
        const meaning = typeData.nameMeaning ? ` — ${typeData.nameMeaning}` : '';
        title = `${transliteration}${arabicName}`;
        description = `Read ${transliteration}${meaning} with Arabic text, translation, and navigation support on ${SITE_NAME}.`;
    } else {
        const label = routeType.charAt(0).toUpperCase() + routeType.slice(1);
        title = `${label} ${index}`;
        description = `Read and explore ${label} ${index} in the Quran with Arabic text and translations on ${SITE_NAME}.`;
    }

    return {
        title: {
            absolute: `${title} | ${SITE_NAME}`,
        },
        description,
    };
}