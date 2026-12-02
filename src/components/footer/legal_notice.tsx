"use client"

import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import type { Dictionary } from "@/i18n/get_dictionary";

type LegalNoticeProps = {
    labels: Dictionary["legal"];
    contactHref: string;
}

export default function LegalNotice({ labels, contactHref }: LegalNoticeProps) {
    const dialogRef = useRef<HTMLDialogElement>(null)

    return (
        <>
            <button
                type="button"
                onClick={() => dialogRef.current?.showModal()}
                aria-haspopup="dialog"
                className="link link-hover"
            >
                {labels.title}
            </button>

            <dialog ref={dialogRef} className="modal" aria-labelledby="legal-title">
                <div className="modal-box max-w-2xl flex flex-col gap-6 p-6 sm:p-8 text-left">
                    <div className="flex items-start justify-between gap-4">
                        <h2 id="legal-title" className="font-poppins text-3xl font-bold">{labels.title}</h2>
                        <form method="dialog">
                            <button className="btn btn-ghost btn-circle btn-sm" aria-label={labels.close}>
                                <FontAwesomeIcon icon={faXmark} className="text-lg" />
                            </button>
                        </form>
                    </div>

                    <section aria-labelledby="legal-editor" className="flex flex-col gap-1">
                        <h3 id="legal-editor" className="font-poppins text-lg font-bold">{labels.editorTitle}</h3>
                        <p>{labels.editor}</p>
                        <p>{labels.publisher}</p>
                        <p>
                            {labels.contactBefore}<a href={contactHref} onClick={() => dialogRef.current?.close()} className="link">{labels.contactLink}</a>{labels.contactAfter}
                        </p>
                    </section>

                    <section aria-labelledby="legal-host" className="flex flex-col gap-1">
                        <h3 id="legal-host" className="font-poppins text-lg font-bold">{labels.hostTitle}</h3>
                        <p>Vercel Inc.</p>
                        <p>{labels.hostAddress}</p>
                        <p>
                            <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="link">vercel.com</a>
                        </p>
                    </section>

                    <section aria-labelledby="legal-ip" className="flex flex-col gap-1">
                        <h3 id="legal-ip" className="font-poppins text-lg font-bold">{labels.ipTitle}</h3>
                        <p>
                            {labels.ip}
                        </p>
                    </section>

                    <section aria-labelledby="legal-data" className="flex flex-col gap-1">
                        <h3 id="legal-data" className="font-poppins text-lg font-bold">{labels.dataTitle}</h3>
                        <p>
                            {labels.dataNoCookies}
                        </p>
                        <p>
                            {labels.dataTheme}
                        </p>
                        <p>
                            {labels.dataLogs}
                        </p>
                    </section>
                </div>
                <form method="dialog" className="modal-backdrop">
                    <button tabIndex={-1}>{labels.backdropClose}</button>
                </form>
            </dialog>
        </>
    )
}
