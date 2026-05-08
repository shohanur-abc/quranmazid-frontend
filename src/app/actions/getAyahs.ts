"use server";

import { getQuranMazidAPI } from '@/lib/api/generated';
import { AyahDataDto } from '@/lib/api/model';
import { ensureApiClientInit } from '@/lib/api/init';

export async function getAyahs(start: number, end: number): Promise<AyahDataDto[]> {
    ensureApiClientInit();
    try {
        const api = getQuranMazidAPI();
        return await api.getAyahs({
            start,
            end,
        });
    } catch (e) {
        console.error(e);
        return [];
    }
}
