import { redirect } from "next/navigation";
import { Reader } from "./virtual-reader";
import { SurahHeader } from "@/components/surah-header";
import { getAyahs } from "@/api/get-ayahs";
import { resolveSlug } from "@/api/resolve-slug";
import { cacheLife } from "next/cache";
import { validateRange, withTiming } from "@/lib/utils";
import NotFound from "@/app/not-found";
import { toast } from "sonner";


// TODO: Refactor caching strategy to be component-scoped instead of route-level
export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
    "use cache: remote";
    cacheLife("max");

    const { slug } = await params;
    const [type, value] = slug;

    if (Number(slug[0])) redirect(`/surah/${slug[0]}`);

    validateRange(type, value);

    const resolved = await withTiming(`resolveSlug(${slug.join('/')})`, () => resolveSlug(slug));
    if (!resolved) {
        return toast.error("Invalid route or data not found") || <NotFound />;
    }

    const { globalStart, globalEnd, startingSurah, startingAyahNumber } = resolved;
    const ayahs = await withTiming(`getAyahs(${globalStart}, ${globalEnd})`, () => getAyahs(globalStart, globalEnd));

    return (
        <>
            <SurahHeader
                title={startingSurah?.nameTransliteration ?? 'Surah'}
                ayahCount={startingSurah?.ayahCount ?? 0}
                revelationPlace={startingSurah?.revelationType}
                bismillah={startingAyahNumber == 1}
            />
            <Reader allAyahs={ayahs} />
        </>
    );
}

