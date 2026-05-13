import { Reader } from "./virtual-reader";
import { SurahHeader } from "@/components/surah-header";
import { getAyahs } from "@/api/get-ayahs";
import { cacheLife } from "next/cache";
import { validateRange, withTiming } from "@/lib/utils";
import NotFound from "@/app/not-found";
import { toast } from "sonner";
import { Suspense } from "react";
import { getResolvedSlug } from "./slug-metadata";
import { redirect } from "next/navigation";


// TODO: Refactor caching strategy to be component-scoped instead of route-level
export default async function Page({
    params,
}: {
    params: Promise<{ slug: string[] }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    "use cache: remote";
    cacheLife("max");

    const { slug } = await params;
    const [type, value] = slug;
    
    Number(type) && redirect(`surah/${type}`);  // eslint-disable-line @typescript-eslint/no-unused-expressions

    validateRange(type, value);

    const resolved = await withTiming(`resolveSlug(${slug.join('/')})`, () => getResolvedSlug(slug));
    if (!resolved) {
        return toast.error("Invalid route or data not found") || <NotFound />;
    }

    const { globalStart, globalEnd, startingSurah, startingAyahNumber } = resolved;
    const ayahs = await withTiming(`getAyahs(${globalStart}, ${globalEnd})`, () => getAyahs(globalStart, globalEnd));

    return (
        <>
            <Suspense>
                <SurahHeader
                    title={startingSurah?.nameTransliteration ?? 'Surah'}
                    ayahCount={startingSurah?.ayahCount ?? 0}
                    revelationPlace={startingSurah?.revelationType}
                    bismillah={startingAyahNumber == 1}
                />
                <Reader allAyahs={ayahs} />
            </Suspense>
        </>
    );
}

