import Image from "next/image";
import madinahImage from "../../public/madinah.png";
import makkahImage from "../../public/makkah.png";
import bismillahImage from "../../public/bismillah.svg";
import { RevelationPlaceType } from "@/types";

type SurahHeaderProps = {
    title: string;
    ayahCount: number;
    revelationPlace?: RevelationPlaceType;
    bismillah?: boolean;
};

export function SurahHeader({
    title,
    ayahCount,
    revelationPlace,
    bismillah = false,
}: SurahHeaderProps) {
    return (
        <header className="grid grid-cols-1 items-center gap-y-6 px-4 py-5 md:grid-cols-3 md:gap-y-0 md:px-6 lg:px-8">

            {revelationPlace ?
                <div className="hidden w-40 md:block">
                    <Image
                        src={revelationPlace === "Makkah" ? makkahImage : madinahImage}
                        alt={revelationPlace}
                        width={349}
                        height={236}
                        className="not-[[data-theme=light]_&]:invert"
                        priority
                    />
                </div>
                : <div />}

            <div className="space-y-2 text-center">
                <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                    {title}
                </h1>

                <p className="text-sm capitalize text-muted-foreground md:text-base">
                    Ayah {ayahCount}, {revelationPlace}
                </p>
            </div>

            {(bismillah && title !== "Al-Faatiha") ? (
                <Image
                    src={bismillahImage}
                    alt="Bismillah"
                    width={220}
                    height={45}
                    className="mx-auto opacity-50 not-[[data-theme=light]_&]:invert max-md:max-w-[40cqw] md:justify-self-end"
                />
            ) : <div />}
        </header>
    );
}