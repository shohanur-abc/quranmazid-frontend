import { SurahCard } from "@/components/surah-card";
import { ShowMoreWrapper } from "@/components/show-more-wrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getHomePageData } from "@/api/get-home-page-data";
import { cacheLife } from "next/cache";
import { Suspense } from "react";


export default async function Home() {
    "use cache";
    cacheLife('max')

    const data = await getHomePageData();

    if (!data) {
        return (
            <div className="bg-background min-h-screen text-foreground font-sans p-4 @3xl:p-8 max-w-7xl mx-auto">
                <h1 className="text-2xl font-bold">Failed to load data. Please try again later.</h1>
            </div>
        );
    }

    const { surahs, juzData, pages, sajdas, rukus, manzils, hizbQuarters } = data;

    return (
        <Suspense>
            <div className="bg-background min-h-screen text-foreground font-sans p-4 @3xl:p-8 max-w-7xl mx-auto">
                <Tabs defaultValue="surah" className="w-full">
                    <div className="flex flex-col @3xl:flex-row items-start @3xl:items-center justify-between mb-4 gap-4">
                        {/* <h1 className="text-3xl font-bold tracking-tight">Quran Mazid</h1> */}
                        <div className="w-full @3xl:w-auto overflow-x-auto ml-auto">
                            <TabsList className="inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground w-auto mb-2 @3xl:mb-0 whitespace-nowrap">
                                <TabsTrigger value="surah">Surah</TabsTrigger>
                                <TabsTrigger value="juz">Juz</TabsTrigger>
                                <TabsTrigger value="page">Page</TabsTrigger>
                                <TabsTrigger value="ruku">Ruku</TabsTrigger>
                                <TabsTrigger value="manzil">Manzil</TabsTrigger>
                                <TabsTrigger value="hizb">Hizb Quarter</TabsTrigger>
                                <TabsTrigger value="sajda">Sajda</TabsTrigger>
                            </TabsList>
                        </div>
                    </div>

                    <TabsContent value="surah">
                        <ShowMoreWrapper className="grid grid-cols-1 @3xl:grid-cols-2 @5xl:grid-cols-3 gap-4 w-full" initialCount={30} step={100}>
                            {surahs.map((idx) => (
                                <SurahCard
                                    key={idx.surahNumber}
                                    idx={String(idx.surahNumber)}
                                    title={idx.nameTransliteration ?? `Surah ${idx.surahNumber}`}
                                    subtitle={idx.nameMeaning}
                                    arabicName={idx.nameArabic}
                                    href={`/surah/${idx.surahNumber}`}
                                />
                            ))}
                        </ShowMoreWrapper>
                    </TabsContent>

                    <TabsContent value="juz">
                        <ShowMoreWrapper className="columns-1 @3xl:columns-2 @5xl:columns-3 @7xl:columns-4 gap-3 w-full" initialCount={20} step={10}>
                            {juzData.map((idx) => (
                                <div key={idx.juz} className="break-inside-avoid mb-3 bg-muted/20 p-4 rounded-md">
                                    <h3 className="text-primary font-bold text-sm mb-4">Juz {String(idx.juz).padStart(2, '0')}</h3>
                                    <div className="flex flex-col gap-3">
                                        {idx.surahs.map((surah) => (
                                            <SurahCard
                                                key={`${idx.juz}-${surah.surahNumber}`}
                                                idx={String(surah.surahNumber)}
                                                title={surah.nameTransliteration ?? `Surah ${surah.surahNumber}`}
                                                subtitle={surah.nameMeaning}
                                                href={`/surah/${surah.surahNumber}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </ShowMoreWrapper>
                    </TabsContent>

                    <TabsContent value="page">
                        <ShowMoreWrapper className="grid grid-cols-1 @3xl:grid-cols-2 @5xl:grid-cols-3 @7xl:grid-cols-5 gap-4 w-full" initialCount={50} step={50}>
                            {pages.map((idx) => (
                                <SurahCard
                                    key={idx.id}
                                    idx={String(idx.id).padStart(2, '0')}
                                    title={`Page ${String(idx.id).padStart(2, '0')}`}
                                    subtitle={idx.subtitle}
                                    href={`/page/${idx.id}`}
                                />
                            ))}
                        </ShowMoreWrapper>
                    </TabsContent>

                    <TabsContent value="ruku">
                        <ShowMoreWrapper className="grid grid-cols-1 @3xl:grid-cols-2 @5xl:grid-cols-3 @7xl:grid-cols-5 gap-4 w-full" initialCount={50} step={50}>
                            {rukus.map((idx) => (
                                <SurahCard
                                    key={idx.id}
                                    idx={String(idx.id).padStart(2, '0')}
                                    title={`Ruku ${String(idx.id).padStart(2, '0')}`}
                                    subtitle={idx.subtitle}
                                    href={`/ruku/${idx.id}`}
                                />
                            ))}
                        </ShowMoreWrapper>
                    </TabsContent>

                    <TabsContent value="manzil">
                        <ShowMoreWrapper className="grid grid-cols-1 @3xl:grid-cols-2 @5xl:grid-cols-3 @7xl:grid-cols-5 gap-4 w-full" initialCount={7} step={7}>
                            {manzils.map((idx) => (
                                <SurahCard
                                    key={idx.id}
                                    idx={String(idx.id).padStart(2, '0')}
                                    title={`Manzil ${String(idx.id).padStart(2, '0')}`}
                                    subtitle={idx.subtitle}
                                    href={`/manzil/${idx.id}`}
                                />
                            ))}
                        </ShowMoreWrapper>
                    </TabsContent>

                    <TabsContent value="hizb">
                        <ShowMoreWrapper className="grid grid-cols-1 @3xl:grid-cols-2 @5xl:grid-cols-3 @7xl:grid-cols-5 gap-4 w-full" initialCount={50} step={50}>
                            {hizbQuarters.map((idx) => (
                                <SurahCard
                                    key={idx.id}
                                    idx={String(idx.id).padStart(2, '0')}
                                    title={`Hizb ${String(idx.id).padStart(2, '0')}`}
                                    subtitle={idx.subtitle}
                                    href={`/hizb/${idx.id}`}
                                />
                            ))}
                        </ShowMoreWrapper>
                    </TabsContent>

                    <TabsContent value="sajda">
                        <ShowMoreWrapper className="grid grid-cols-1 @3xl:grid-cols-2 @5xl:grid-cols-3 @7xl:grid-cols-5 gap-4 w-full" initialCount={15} step={15}>
                            {sajdas.map((idx) => (
                                <SurahCard
                                    key={idx.id}
                                    idx={String(idx.id).padStart(2, '0')}
                                    title={`Sajda ${String(idx.id).padStart(2, '0')}`}
                                    subtitle={idx.subtitle}
                                    href={`/sajda/${idx.id}`}
                                />
                            ))}
                        </ShowMoreWrapper>
                    </TabsContent>
                </Tabs>
            </div>
        </Suspense>
    );
}

