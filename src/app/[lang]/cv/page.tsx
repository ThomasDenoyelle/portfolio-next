import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { Anton, Montserrat } from "next/font/google";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faDownload } from "@fortawesome/free-solid-svg-icons";
import ThemeToggle from "@/components/header/ThemeToggle";
import LanguageSwitch from "@/components/header/LanguageSwitch";
import Footer from "@/components/footer/footer";
import CvHeader from "@/components/cv/cv_header";
import CvSidebar from "@/components/cv/cv_sidebar";
import CvMain from "@/components/cv/cv_main";
import CvModalProvider from "@/components/cv/cv_modal_provider";
import { localizedPath } from "@/i18n/config";
import { getDictionary } from "@/i18n/get_dictionary";
import { getLocale, type LangParams } from "@/i18n/params";
import { alternatesFor, openGraphLocales } from "@/i18n/metadata";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-cv-display" })
const montserrat = Montserrat({ weight: ["500", "700"], subsets: ["latin"], variable: "--font-cv-heading" })

const japaneseCvFonts = {
    "--font-cv-heading": `${montserrat.style.fontFamily}, var(--font-jp), sans-serif`,
} as CSSProperties

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
    const locale = await getLocale(params)
    const { meta } = getDictionary(locale)

    return {
        title: meta.cvTitle,
        description: meta.cvDescription,
        alternates: alternatesFor(locale, "/cv"),
        openGraph: {
            type: "profile",
            ...openGraphLocales(locale),
            url: localizedPath(locale, "/cv"),
            siteName: "Thomas Denoyelle",
            title: meta.cvTitle,
            description: meta.cvDescription,
        },
    }
}

export default async function CvPage({ params }: { params: LangParams }) {
    const locale = await getLocale(params)
    const { cv, theme } = getDictionary(locale)

    return (
        <>
            <nav aria-label={cv.navLabel} className="print:hidden mx-auto flex w-full max-w-[210mm] items-center justify-between gap-2 px-4 py-4 lg:px-0">
                <Link href={localizedPath(locale, "/")} className="btn btn-ghost max-sm:btn-sm">
                    <FontAwesomeIcon icon={faArrowLeft} />
                    {cv.back}
                </Link>
                <div className="flex items-center gap-1">
                    <a href="/profil/CV_Denoyelle_Thomas.pdf" download hrefLang="fr" className="btn btn-primary max-sm:btn-sm">
                        <FontAwesomeIcon icon={faDownload} />
                        <span aria-hidden="true">{cv.pdf}</span>
                        <span className="sr-only">{cv.pdfLabel}</span>
                    </a>
                    <LanguageSwitch locale={locale} path="/cv" />
                    <ThemeToggle labels={theme} />
                </div>
            </nav>

            <main
                className={`${anton.variable} ${montserrat.variable} px-0 pb-12 sm:px-4 print:p-0`}
                style={locale === "ja" ? japaneseCvFonts : undefined}
            >
                <p className="px-4 pb-4 text-center text-sm text-base-content/70 print:hidden">
                    {cv.hint}
                </p>
                <CvModalProvider locale={locale} labels={cv}>
                    <article
                        aria-label={cv.articleLabel}
                        className="mx-auto flex w-full max-w-[210mm] flex-col overflow-hidden bg-cv-paper font-normal text-black shadow-2xl sm:rounded-sm lg:min-h-[297mm] print:h-[297mm] print:min-h-0 print:w-[210mm] print:max-w-none print:rounded-none print:shadow-none print:[print-color-adjust:exact]"
                    >
                        <CvHeader locale={locale} photoAlt={cv.photoAlt} />
                        <div className="grid flex-1 grid-cols-1 lg:grid-cols-[39%_1fr] print:grid-cols-[39%_1fr]">
                            <CvSidebar locale={locale} labels={cv} className="order-2 lg:order-1 lg:ms-6 print:order-1 print:ms-6" />
                            <CvMain locale={locale} labels={cv} className="order-1 lg:order-2 print:order-2" />
                        </div>
                    </article>
                </CvModalProvider>
            </main>
            <div className="print:hidden">
                <Footer locale={locale} />
            </div>
        </>
    )
}
