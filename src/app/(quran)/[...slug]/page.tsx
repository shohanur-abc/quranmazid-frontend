import { InfiniteAyahList } from '@/components/infinite-ayah-list';
import { getAyahs } from '../../../api/get-ayahs';
import { resolveSlug } from '@/api/resolve-slug';
import { redirect } from 'next/navigation';
import { SurahHeader } from '@/components/surah-header';

export const dynamic = 'force-static';
export const dynamicParams = false;


export { generateMetadata } from './metadata';
export { generateStaticParams } from './ssg';

export default async function DynamicRoute({ params }: { params: Promise<{ slug: string[] }> }) {
    const { slug } = await params;
    if (Number(slug[0])) redirect(`/surah/${slug[0]}`);

    const resolved = await resolveSlug(slug);

    if (!resolved) {
        return <div className="p-8 text-center text-xl">Invalid Route or Data not found</div>;
    }

    const { globalStart, globalEnd, startingSurah, startingAyahNumber } = resolved;

    console.log(startingAyahNumber);
    const displayTitle = <SurahHeader title={startingSurah?.nameTransliteration ?? 'Surah'} ayahCount={startingSurah?.ayahCount ?? 0} revelationPlace={startingSurah?.revelationType} bismillah={startingAyahNumber == 1} />;

    const initialEnd = Math.min(globalStart + 9, globalEnd);
    const initialAyahs = await getAyahs(globalStart, initialEnd);

    return (
        <InfiniteAyahList
            globalStart={globalStart}
            globalEnd={globalEnd}
            displayTitle={displayTitle}
            initialAyahs={initialAyahs}
        />
    );
}


