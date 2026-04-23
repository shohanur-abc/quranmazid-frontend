"use server";

export async function getAyahs(start: number, end: number): Promise<AyahData[]> {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
    try {
        const response = await fetch(`${backendUrl}/ayahs?start=${start}&end=${end}`, {
            next: { revalidate: 3600 }
        });
        if (!response.ok) {
            console.error("Failed to fetch ayahs from backend", response.statusText);
            return [];
        }
        const data = await response.json();
        return data as AyahData[];
    } catch (e) {
        console.error(e);
        return [];
    }
}



export type AyahWord = {
    id: string;
    text: string;
    tooltip: string;
};

export type AyahTranslation = {
    id: string;
    language: "bn" | "en";
    text: string;
    translator: string;
    source: string;
};

export type AyahData = {
    id: string;
    surahNumber: number;
    ayahNumber: number;
    arabicText: string;
    words: AyahWord[];
    translations: AyahTranslation[];
};
