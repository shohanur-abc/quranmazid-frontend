"use client";
import { usePathname } from "next/navigation";
import { useRouter } from "next/router";

export default function QuranPage() {
    const slugs = usePathname().split("/");
    const router = useRouter();

    if (Number(slugs[1])) {
        router.push(`/surah/${slugs[1]}`);
        console.warn("Redirecting to surah page since verse number is not provided");
    }



}