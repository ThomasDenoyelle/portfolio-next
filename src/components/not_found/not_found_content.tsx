"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDiagramProject, faHouse } from "@fortawesome/free-solid-svg-icons";
import Logo from "@/components/logo";
import { defaultLocale, hasLocale, localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get_dictionary";

type NotFoundContentProps = {
    texts: Record<Locale, Dictionary["notFound"] & { pageTitle: string }>;
}

export default function NotFoundContent({ texts }: NotFoundContentProps) {
    const firstSegment = usePathname().split("/")[1] ?? ""
    const locale: Locale = hasLocale(firstSegment) ? firstSegment : defaultLocale
    const t = texts[locale]
    const home = localizedPath(locale, "/")

    return (
        <main lang={locale} className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-20 text-center">
            <title>{t.pageTitle}</title>
            <Link href={home} aria-label={t.logoLabel} className="text-base-content hover:opacity-80 transition-opacity">
                <Logo className="h-[26px] w-auto" />
            </Link>
            <p aria-hidden="true" className="font-poppins font-black text-8xl sm:text-9xl text-primary">404</p>
            <h1 className="font-poppins font-bold text-3xl sm:text-4xl text-balance">{t.title}</h1>
            <p className="max-w-md text-lg text-base-content/70 text-balance">
                {t.text}
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
                <Link href={home} className="btn btn-primary btn-lg">
                    <FontAwesomeIcon icon={faHouse} />
                    {t.home}
                </Link>
                <Link href={`${home}#projets`} className="btn btn-outline btn-primary btn-lg">
                    <FontAwesomeIcon icon={faDiagramProject} />
                    {t.projects}
                </Link>
            </div>
        </main>
    );
}
