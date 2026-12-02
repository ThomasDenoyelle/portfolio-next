import type { Metadata } from "next";
import Link from "next/link";
import { Anton, Montserrat } from "next/font/google";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faDownload } from "@fortawesome/free-solid-svg-icons";
import ThemeToggle from "@/components/header/ThemeToggle";
import Footer from "@/components/footer/footer";
import CvHeader from "@/components/cv/cv_header";
import CvSidebar from "@/components/cv/cv_sidebar";
import CvMain from "@/components/cv/cv_main";
import CvModalProvider from "@/components/cv/cv_modal_provider";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-cv-display" })
const montserrat = Montserrat({ weight: ["500", "700"], subsets: ["latin"], variable: "--font-cv-heading" })

const description = "CV interactif de Thomas Denoyelle, étudiant en 3ᵉ année de BUT Informatique, à la recherche d’un stage en développement de janvier à avril 2027."

export const metadata: Metadata = {
    title: "CV - Thomas Denoyelle",
    description,
    alternates: { canonical: "/cv" },
    openGraph: {
        type: "profile",
        locale: "fr_FR",
        url: "/cv",
        siteName: "Thomas Denoyelle",
        title: "CV - Thomas Denoyelle",
        description,
    },
}

export default function CvPage() {
    return (
        <>
            <nav aria-label="Navigation du CV" className="print:hidden mx-auto flex w-full max-w-[210mm] items-center justify-between gap-2 px-4 py-4 lg:px-0">
                <Link href="/" className="btn btn-ghost max-sm:btn-sm">
                    <FontAwesomeIcon icon={faArrowLeft} />
                    Portfolio
                </Link>
                <div className="flex items-center gap-1">
                    <a href="/profil/CV_Denoyelle_Thomas.pdf" download className="btn btn-primary max-sm:btn-sm">
                        <FontAwesomeIcon icon={faDownload} />
                        PDF
                    </a>
                    <ThemeToggle />
                </div>
            </nav>

            <main className={`${anton.variable} ${montserrat.variable} px-0 pb-12 sm:px-4 print:p-0`}>
                <p className="px-4 pb-4 text-center text-sm text-base-content/70 print:hidden">
                    Cliquez sur un élément du CV pour en savoir plus.
                </p>
                <CvModalProvider>
                    <article
                        aria-label="CV de Thomas Denoyelle"
                        className="mx-auto flex w-full max-w-[210mm] flex-col overflow-hidden bg-cv-paper font-normal text-black shadow-2xl sm:rounded-sm lg:min-h-[297mm] print:h-[297mm] print:min-h-0 print:w-[210mm] print:max-w-none print:rounded-none print:shadow-none print:[print-color-adjust:exact]"
                    >
                        <CvHeader />
                        <div className="grid flex-1 grid-cols-1 lg:grid-cols-[39%_1fr] print:grid-cols-[39%_1fr]">
                            <CvSidebar className="order-2 lg:order-1 lg:ms-6 print:order-1 print:ms-6" />
                            <CvMain className="order-1 lg:order-2 print:order-2" />
                        </div>
                    </article>
                </CvModalProvider>
            </main>
            <div className="print:hidden">
                <Footer />
            </div>
        </>
    )
}
