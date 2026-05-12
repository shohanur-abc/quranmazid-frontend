import { cacheLife } from "next/cache";
import { Tabs } from "./tabs";

// TODO: Add a hero section with a call-to-action button
// TODO: Add a header with navigation links and a logo

export default async function Home() {
    "use cache: remote";
    cacheLife('max')

    return (
        <div className="bg-background min-h-screen text-foreground font-sans">
            {/* <Navbar style={{ height: "var(--header-height)" }} /> */}
            {/* <HeroSection /> */}

            <div className="max-w-[1320px] mx-auto  p-4 @3xl:p-8">
                <Tabs />
            </div>
        </div>
    );
}

