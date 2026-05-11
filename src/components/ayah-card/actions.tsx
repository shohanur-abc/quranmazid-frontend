import { Play, BookOpen, Bookmark, Copy, LinkIcon, Share2 } from "lucide-react";

export const ayahActions: AyahActionsProps[] = [
    {
        id: "play",
        label: "Play",
        icon: <Play />,
    },
    {
        id: "tafsir",
        label: "Tafsir",
        icon: <BookOpen />,
    },
    {
        id: "bookmark",
        label: "Bookmark",
        icon: <Bookmark />,
    },
    {
        id: "copy-ayah",
        label: "Copy Ayah",
        icon: <Copy />,
        hidden: true,
    },
    {
        id: "copy-link",
        label: "Copy Link",
        icon: <LinkIcon />,
        hidden: true,
    },
    {
        id: "share",
        label: "Share Ayah",
        icon: <Share2 />,
        hidden: true,
    },
]

export interface AyahActionsProps {
    id: "play" | "tafsir" | "bookmark" | "copy-ayah" | "copy-link" | "share";
    label: string;
    icon: React.ReactNode;
    onClick?: () => void;
    hidden?: boolean;
    disabled?: boolean;
}