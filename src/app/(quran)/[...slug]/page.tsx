import { InfiniteAyahList } from '@/components/infinite-ayah-list';
import { getAyahs } from '../../../api/get-ayahs';
import { ReactNode } from 'react';
import { resolveSlug } from '@/api/resolve-slug';
import { redirect } from 'next/navigation';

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

    const { routeType, index, globalStart, globalEnd, typeData } = resolved;

    let displayTitle: ReactNode;
    if (routeType === 'surah') {
        displayTitle = (
            <>
                {typeData.nameTransliteration ?? 'Surah'}{' '}
                <span className="font-uthmani"> ({typeData.nameArabic ?? ''})</span>
            </>
        );
    } else {
        const titleStr = routeType.charAt(0).toUpperCase() + routeType.slice(1);
        displayTitle = `${titleStr} ${index}`;
    }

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


