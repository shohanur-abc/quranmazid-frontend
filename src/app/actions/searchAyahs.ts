"use server";

import { getQuranMazidAPI } from '@/lib/api/generated';
import { SearchResultDto } from '@/lib/api/model';
import { ensureApiClientInit } from '@/lib/api/init';

export async function searchAyahs(query: string): Promise<SearchResultDto[]> {
    if (!query || query.trim().length < 3) return [];

    ensureApiClientInit();
    try {
        const api = getQuranMazidAPI();
        return await api.searchAyahs({
            q: query,
        });
    } catch (e) {
        console.error(e);
        return [];
    }
}
