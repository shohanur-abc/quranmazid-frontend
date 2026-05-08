import { InfiniteAyahList } from '@/components/infinite-ayah-list';
import { getAyahs } from '../actions/getAyahs';
import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { SITE_NAME } from '@/lib/seo';
import { getQuranMazidAPI } from '@/lib/api/generated';
import { ensureApiClientInit } from '@/lib/api/init';
import { ResolvedSlugDto } from '@/lib/api/model';
import quranMetadata from '../../../public/metadata.json';

export const dynamic = 'force-static';
export const dynamicParams = false;

type SupportedType =
    | 'surah'
    | 'juz'
    | 'page'
    | 'hizb'
    | 'manzil'
    | 'sajda'
    | 'ruku';

const TYPE_INDEX_KEYS: Record<SupportedType, string> = {
    surah: 'surahNumber',
    juz: 'juzNumber',
    page: 'pageNumber',
    hizb: 'hizbNumber',
    manzil: 'manzilNumber',
    sajda: 'sajdaId',
    ruku: 'rukuNumber',
};

async function resolveSlug(slug: string[]): Promise<ResolvedSlugDto | null> {
    ensureApiClientInit();
    try {
        const api = getQuranMazidAPI();
        return await api.resolveSlug({
            slug: slug.join('/'),
        });
    } catch {
        return null;
    }
}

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

export default async function DynamicRoute({
    params,
}: {
    params: Promise<{ slug: string[] }>;
}) {
    const { slug } = await params;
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

export function generateStaticParams(): { slug: string[] }[] {
    const params: { slug: string[] }[] = [];

    const surahs = quranMetadata.surah.slice(1);
    for (const surah of surahs) {
        if (!surah) continue;
        params.push({ slug: [String(surah.surahNumber)] });
        params.push({ slug: ['surah', String(surah.surahNumber)] });
    }

    const extraTypes: SupportedType[] = [
        'juz',
        'page',
        'hizb',
        'manzil',
        'sajda',
        'ruku',
    ];

    for (const type of extraTypes) {
        const items = (quranMetadata[type] as Array<Record<string, unknown> | null>).slice(1);
        const indexKey = TYPE_INDEX_KEYS[type];

        for (const item of items) {
            if (!item) continue;
            const id = item[indexKey];
            if (id == null) continue;

            params.push({ slug: [type, String(id)] });
            if (type === 'hizb') {
                params.push({ slug: ['hizb-quarter', String(id)] });
            }
        }
    }

    return params;
}
