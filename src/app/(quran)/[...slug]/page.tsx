import { redirect } from "next/navigation";
import { Reader } from "./virtual-reader";
import { SurahHeader } from "@/components/surah-header";
import { getAyahs } from "@/api/get-ayahs";
import { resolveSlug } from "@/api/resolve-slug";
import { cacheLife } from "next/cache";
import { Suspense } from "react";


export default async function Cached({ params }: { params: Promise<{ slug: string[] }> }) {
    "use cache";
    cacheLife('max')

    const { slug } = await params;
    if (Number(slug[0])) redirect(`/surah/${slug[0]}`);

    console.log('hello world')

    const resolved = await resolveSlug(slug);

    if (!resolved) {
        return <div className="p-8 text-center text-xl">Invalid Route or Data not found</div>;
    }

    const { globalStart, globalEnd, startingSurah, startingAyahNumber } = resolved;

    const ayahs = await getAyahs(globalStart, globalEnd);

    return (
        <main>
            <SurahHeader title={startingSurah?.nameTransliteration ?? 'Surah'} ayahCount={startingSurah?.ayahCount ?? 0} revelationPlace={startingSurah?.revelationType} bismillah={startingAyahNumber == 1} />
            <Suspense>
                <Reader allAyahs={ayahs} />
            </Suspense>
        </main>
    );
}