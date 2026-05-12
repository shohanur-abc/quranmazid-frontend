import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <div className="flex h-screen flex-col items-center justify-center gap-4 px-6 text-center">
            {/* Title */}
            <h1 className="text-4xl font-bold uppercase text-primary md:text-6xl">
                Subhanallah
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-muted-foreground md:text-2xl">
                Page Not Found
            </p>

            {/* Description */}
            <p className="max-w-md text-base text-muted-foreground/80 md:text-lg">
                {"We're sorry, the page you're looking for could not be found. Please"}
                return to the homepage.
            </p>

            {/* Back button */}
            <Link
                href="/"
                className="mt-6 flex max-w-xs items-center gap-3 rounded-full bg-primary px-6 py-3 text-primary-foreground transition hover:opacity-90"
            >
                <ArrowLeft className="h-4 w-4" />

                <span className="text-base font-medium">Back to Home</span>
            </Link>
        </div>
    );
}