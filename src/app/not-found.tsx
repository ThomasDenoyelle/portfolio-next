import type { Metadata } from "next";
import Logo from "@/components/logo";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDiagramProject, faHouse } from "@fortawesome/free-solid-svg-icons";

export const metadata: Metadata = {
    title: "Page introuvable | Thomas Denoyelle",
};

export default function NotFound() {
    return (
        <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-20 text-center">
            <Link href="/" aria-label="Thomas Denoyelle, retour à l'accueil" className="text-base-content hover:opacity-80 transition-opacity">
                <Logo className="h-[26px] w-auto" />
            </Link>
            <p aria-hidden="true" className="font-poppins font-black text-8xl sm:text-9xl text-primary">404</p>
            <h1 className="font-poppins font-bold text-3xl sm:text-4xl text-balance">Cette page n&apos;existe pas</h1>
            <p className="max-w-md text-lg text-base-content/70 text-balance">
                Le lien est peut-être cassé, ou la page a été déplacée.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
                <Link href="/" className="btn btn-primary btn-lg">
                    <FontAwesomeIcon icon={faHouse} />
                    Retour à l&apos;accueil
                </Link>
                <Link href="/#projets" className="btn btn-outline btn-primary btn-lg">
                    <FontAwesomeIcon icon={faDiagramProject} />
                    Voir mes projets
                </Link>
            </div>
        </main>
    );
}
