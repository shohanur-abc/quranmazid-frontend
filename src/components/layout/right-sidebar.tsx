"use client";

import React, { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BookOpen, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { ArabicFontSizeSlider } from "@/features/slide-arabic-font-size.tsx";
import { TranslationFontSizeSlider } from "@/features/slide-translation-font-size";
import { SelectArabicFontFace } from "@/features/select-arabic-font-face";
import { SelectTranslationLanguage } from "@/features/select-translations";
import { SelectWordByWordLanguage } from "@/features/select-word-by-word-language";
import { EnableWordByWordView } from "@/features/enable-word-by-word-view";

export function RightSidebar({ }: { isMobile?: boolean } = {}) {
    const [mounted, setMounted] = useState(false);
    const [showTajweed, setShowTajweed] = useLocalStorage<boolean>("show-tajweed", false);

    useEffect(() => {
        setTimeout(() => setMounted(true), 0);
    }, []);

    // Don't render content until mounted to prevent hydration mismatches
    if (!mounted) {
        return (
            <div className="flex h-full flex-col bg-background text-foreground border-l animate-pulse">
                <div className="p-4">
                    <div className="h-10 bg-muted rounded-full w-full"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-full flex-col bg-background text-foreground border-l">
            <Tabs defaultValue="translation" className="flex flex-col h-full w-full">
                <div className="p-4 border-b border-border/50">
                    <TabsList className="grid w-full grid-cols-2 bg-muted">
                        <TabsTrigger value="translation">Translation</TabsTrigger>
                        <TabsTrigger value="reading">Reading</TabsTrigger>
                    </TabsList>
                </div>

                <ScrollArea className="flex-1">
                    <TabsContent value="translation" className="m-0 p-4 outline-none space-y-6">

                        <Accordion type="single" defaultValue={"font-settings"} className="w-full rounded-md">

                            <AccordionItem value="reading-settings" className="bg-card shadow-sm">
                                <AccordionTrigger className="hover:no-underline py-4">
                                    <div className="flex items-center gap-3">
                                        <BookOpen className="h-5 w-5 text-muted-foreground" />
                                        <span className="font-medium">Reading Settings</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pt-2 pb-4 text-sm">
                                    <div className="space-y-6 flex flex-col">
                                        <SelectTranslationLanguage />
                                        <SelectWordByWordLanguage />
                                        <EnableWordByWordView />

                                        <div className="flex items-center justify-between">
                                            <Label className="text-base font-medium text-muted-foreground cursor-pointer" htmlFor="show-tajweed-toggle">Tajweed</Label>
                                            <Switch id="show-tajweed-toggle" disabled checked={showTajweed} onCheckedChange={setShowTajweed} />
                                        </div>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="font-settings" className="bg-card ">
                                <AccordionTrigger className="hover:no-underline py-4">
                                    <div className="flex items-center gap-3">
                                        <Type className="h-5 w-5 text-primary" />
                                        <span className="font-medium text-primary">Font Settings</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pt-2 pb-4 space-y-6">
                                    <ArabicFontSizeSlider />
                                    <TranslationFontSizeSlider />
                                    <SelectArabicFontFace />
                                </AccordionContent>
                            </AccordionItem>

                        </Accordion>

                        {/* Support Banner */}
                        <div className="border border-border bg-card p-5 space-y-4 shadow-sm rounded-md">
                            <h3 className="font-semibold text-lg">Help spread the knowledge of Islam</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                Your regular support helps us reach our religious brothers and sisters with the message of Islam. Join our mission and be part of the big change.
                            </p>
                            <Button className="w-full text-primary-foreground font-semibold">
                                Support Us
                            </Button>
                        </div>

                    </TabsContent>

                    <TabsContent value="reading" className="m-0 p-4 outline-none">
                        <div className="flex flex-col items-center justify-center p-8 text-center h-full text-muted-foreground">
                            <BookOpen className="h-12 w-12 mb-4 opacity-20" />
                            <p>Reading mode settings unavailable.</p>
                        </div>
                    </TabsContent>

                </ScrollArea>
            </Tabs>
        </div>
    );
}