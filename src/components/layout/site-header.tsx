"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Settings2, Search, Heart } from "lucide-react";
import { LeftSidebar } from "./left-sidebar";
import { RightSidebar } from "./right-sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ToggleTheme } from "@/features/toggle-theme";
import { SearchDialog } from "@/components/search-dialog";

export function SiteHeader(props: React.HTMLAttributes<HTMLElement>) {
    const [leftOpen, setLeftOpen] = useState(false);
    const [rightOpen, setRightOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const pathname = usePathname();

    return (
        <div className="border-b bg-background/80 sticky top-0 left-0 right-0 z-50 backdrop-blur">
            <header  {...props} className={cn(
                "flex shrink-0 items-center justify-between px-4 @3xl:px-6 ",
                pathname === "/" && "max-w-7xl mx-auto w-full",
                "h-(--header-height)"
            )}>
                <div className="flex items-center gap-4">
                    <Sheet open={leftOpen} onOpenChange={setLeftOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="@3xl:hidden bg-primary/10 hover:bg-primary/20 rounded-full">
                                <Menu className="h-5 w-5 text-primary" />
                                <span className="sr-only">Toggle navigation menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="data-[side=left]:w-full md:data-[side=left]:w-[340px] p-0 border-r-border/r bg-background">
                            <LeftSidebar />
                        </SheetContent>
                    </Sheet>
                    <Link href="/" className="select-none space-y-[2px] text-left">
                        <p className="text-dark text-base mt-[2px] font-sans @3xl:text-xl font-bold leading-none">Quran Mazid</p>
                        <p className="w-max text-[10px] tracking-tight hidden @3xl:block">Read, Study, and Learn The Quran</p>
                    </Link>
                </div>
                <div className="flex items-center gap-4 @3xl:gap-6">
                    <Button variant="ghost" size="icon" onClick={() => setSearchOpen(true)} className="rounded-full bg-primary/10 hover:bg-primary/20">
                        <Search className="h-4 w-4 text-primary" />
                        <span className="sr-only">Search</span>
                    </Button>
                    <SearchDialog open={searchOpen} setOpen={setSearchOpen} />
                    <ToggleTheme />
                    <Button className="hidden @3xl:flex rounded-full">
                        Support Us <Heart className="h-4 w-4 fill-current" />
                    </Button>

                    <Sheet open={rightOpen} onOpenChange={setRightOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="@7xl:hidden ml-2 rounded-full border border-border/10 bg-primary/10 hover:bg-primary/20">
                                <Settings2 className="h-5 w-5 text-primary" />
                                <span className="sr-only">Toggle settings panel</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="data-[side=right]:w-full md:data-[side=right]:w-[340px] p-0 border-l-border/l bg-background">
                            <RightSidebar isMobile />
                        </SheetContent>
                    </Sheet>
                </div>
            </header>
        </div>
    );
}
