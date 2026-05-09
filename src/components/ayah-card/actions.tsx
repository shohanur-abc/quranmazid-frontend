import { Play, BookOpen, Bookmark, Copy, LinkIcon, Share2 } from "lucide-react";

export const ayahActions: AyahActionsProps[] = [
    {
        label: "Play",
        icon: <Play />,
    },
    {
        label: "Tafsir",
        icon: <BookOpen />,
    },
    {
        label: "Bookmark",
        icon: <Bookmark />,
    },
    {
        label: "Copy Ayah",
        icon: <Copy />,
        hidden: true,
    },
    {
        label: "Copy Link",
        icon: <LinkIcon />,
        hidden: true,
    },
    {
        label: "Share Ayah",
        icon: <Share2 />,
        hidden: true,
    },
]

export interface AyahActionsProps {
    label: string;
    icon: React.ReactNode;
    onClick?: () => void;
    hidden?: boolean;
    disabled?: boolean;
}