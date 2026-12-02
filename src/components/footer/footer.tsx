import LegalNotice from "@/components/footer/legal_notice";
import { localizedPath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get_dictionary";

export default function Footer({ locale }: { locale: Locale }) {
    const { footer, legal } = getDictionary(locale)

    return (
        <footer className="bg-base-300 text-base-content border-t border-line">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm sm:flex-row">
                <p>© {new Date().getFullYear()} Thomas Denoyelle. {footer.rights}</p>
                <LegalNotice labels={legal} contactHref={`${localizedPath(locale, "/")}#contact`} />
            </div>
        </footer>
    )
}
