"use client"

import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

export default function LegalNotice() {
    const dialogRef = useRef<HTMLDialogElement>(null)

    return (
        <>
            <button
                type="button"
                onClick={() => dialogRef.current?.showModal()}
                aria-haspopup="dialog"
                className="link link-hover"
            >
                Mentions légales
            </button>

            <dialog ref={dialogRef} className="modal" aria-labelledby="legal-title">
                <div className="modal-box max-w-2xl flex flex-col gap-6 p-6 sm:p-8 text-left">
                    <div className="flex items-start justify-between gap-4">
                        <h2 id="legal-title" className="font-poppins text-3xl font-bold">Mentions légales</h2>
                        <form method="dialog">
                            <button className="btn btn-ghost btn-circle btn-sm" aria-label="Fermer les mentions légales">
                                <FontAwesomeIcon icon={faXmark} className="text-lg" />
                            </button>
                        </form>
                    </div>

                    <section aria-labelledby="legal-editor" className="flex flex-col gap-1">
                        <h3 id="legal-editor" className="font-poppins text-lg font-bold">Éditeur du site</h3>
                        <p>Thomas Denoyelle, particulier. Ce site est un portfolio personnel, sans activité commerciale.</p>
                        <p>Directeur de la publication : Thomas Denoyelle.</p>
                        <p>
                            Contact : via la <a href="#contact" onClick={() => dialogRef.current?.close()} className="link">section Contact</a> du site.
                        </p>
                    </section>

                    <section aria-labelledby="legal-host" className="flex flex-col gap-1">
                        <h3 id="legal-host" className="font-poppins text-lg font-bold">Hébergement</h3>
                        <p>Vercel Inc.</p>
                        <p>440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis</p>
                        <p>
                            <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="link">vercel.com</a>
                        </p>
                    </section>

                    <section aria-labelledby="legal-ip" className="flex flex-col gap-1">
                        <h3 id="legal-ip" className="font-poppins text-lg font-bold">Propriété intellectuelle</h3>
                        <p>
                            Les textes, photos et le logo de ce site appartiennent à Thomas Denoyelle. Toute reproduction sans autorisation est interdite.
                            Les noms et logos des technologies citées appartiennent à leurs propriétaires respectifs.
                        </p>
                    </section>

                    <section aria-labelledby="legal-data" className="flex flex-col gap-1">
                        <h3 id="legal-data" className="font-poppins text-lg font-bold">Données personnelles et cookies</h3>
                        <p>
                            Ce site ne dépose aucun cookie, n&apos;utilise aucun outil de mesure d&apos;audience et ne collecte aucune donnée via un formulaire.
                        </p>
                        <p>
                            Votre choix de thème (clair ou sombre) est enregistré uniquement dans votre navigateur et n&apos;est jamais transmis.
                        </p>
                        <p>
                            Comme tout hébergeur, Vercel peut conserver des journaux techniques (dont l&apos;adresse IP) pour assurer la sécurité et le bon fonctionnement du service.
                        </p>
                    </section>
                </div>
                <form method="dialog" className="modal-backdrop">
                    <button tabIndex={-1}>Fermer</button>
                </form>
            </dialog>
        </>
    )
}
