import Image from "next/image";
import { cvHeader } from "@/data/cv";

export default function CvHeader() {
    return (
        <header className="flex flex-col items-center gap-6 bg-cv-dark px-6 py-8 text-cv-light sm:flex-row sm:gap-10 sm:px-10 print:py-4">
            <Image
                src="/profil/hero.webp"
                alt="Photo de Thomas Denoyelle"
                width={176}
                height={176}
                priority
                className="size-36 shrink-0 rounded-full object-cover sm:size-44 print:size-36"
            />
            <div className="flex flex-1 flex-col items-center gap-3 text-center">
                <h1 className="font-(family-name:--font-cv-display) text-5xl leading-none sm:text-6xl">
                    {cvHeader.name}
                </h1>
                <p className="text-lg leading-snug">
                    {cvHeader.headline}
                    <br />
                    {cvHeader.availability}
                </p>
            </div>
        </header>
    )
}
