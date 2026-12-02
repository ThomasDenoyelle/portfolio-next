import LegalNotice from "@/components/footer/legal_notice";

export default function Footer() {
    return (
        <footer className="bg-base-300 text-base-content border-t border-line">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm sm:flex-row">
                <p>© {new Date().getFullYear()} Thomas Denoyelle. Tous droits réservés.</p>
                <LegalNotice />
            </div>
        </footer>
    )
}
