import { redirect } from "next/navigation";
import { Reader } from "./virtual-reader";
import { SurahHeader } from "@/components/surah-header";
import { getAyahs } from "@/api/get-ayahs";
import { resolveSlug } from "@/api/resolve-slug";
import { cacheLife } from "next/cache";



type ResolvedSlug = Awaited<ReturnType<typeof resolveSlug>>;

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
    const { slug } = await params;

    if (Number(slug[0])) redirect(`/surah/${slug[0]}`);
    const resolved = await resolveSlug(slug);
    if (!resolved) {
        return <div className="p-8 text-center text-xl">Invalid Route or Data not found</div>;
    }
    return <CachedContent resolved={resolved} />;
}


async function CachedContent({ resolved }: { resolved: ResolvedSlug }) {
    "use cache";
    cacheLife("max");

    console.log("ENTER:", `${resolved?.globalStart}-${resolved?.globalEnd} ayahs`, new Date().toISOString());


    if (!resolved) {
        return <div className="p-8 text-center text-xl">Invalid Route or Data not found</div>;
    }

    const { globalStart, globalEnd, startingSurah, startingAyahNumber } = resolved;
    const ayahs = await getAyahs(globalStart, globalEnd);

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