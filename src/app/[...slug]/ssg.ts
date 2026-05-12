import { VIEWS } from '@/constants/views';
import quranMetadata from '../../../public/metadata.json';
import { TYPE_INDEX_KEYS } from '@/constants/type-index-keys';

// NOTE: generateStaticParams won't work if cache components are enabled and no need to use it since we are using cache components
export function generateStaticParams(): { slug: string[] }[] {
    const params: { slug: string[] }[] = [];

    const surahs = quranMetadata.surah.slice(1);
    for (const surah of surahs) {
        if (!surah) continue;
        params.push({ slug: [String(surah.surahNumber)] });
        params.push({ slug: ['surah', String(surah.surahNumber)] });
    }


    for (const type of VIEWS) {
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
