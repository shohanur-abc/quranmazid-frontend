import { getAyahs } from "@/api/get-ayahs";
import { resolveSlug } from "@/api/resolve-slug";
import { SurahHeader } from "@/components/surah-header";
import { Reader } from "./virtual-reader";
import { cacheLife } from "next/cache";

export async function Cached({ slug }: { slug: string[] }) {
    // "use cache";
    // cacheLife('max')

    const key = slug.join("/");

    console.log("ENTER:", key, new Date().toISOString());

    const resolved = await resolveSlug(slug);

    if (!resolved) {
        return <div className="p-8 text-center text-xl">Invalid Route or Data not found</div>;
    }

    const { globalStart, globalEnd, startingSurah, startingAyahNumber } = resolved;

    const ayahs = await getAyahs(globalStart, globalEnd);

    return (
        <main>
            <SurahHeader title={startingSurah?.nameTransliteration ?? 'Surah'} ayahCount={startingSurah?.ayahCount ?? 0} revelationPlace={startingSurah?.revelationType} bismillah={startingAyahNumber == 1} />
            <Reader allAyahs={ayahs} />
        </main>
    );
}