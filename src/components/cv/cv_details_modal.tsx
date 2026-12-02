"use client"

import type { Ref } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare, faXmark } from "@fortawesome/free-solid-svg-icons";
import type { CvItem } from "@/data/cv";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get_dictionary";


type CvDetailsModalProps = {
    item: CvItem | null;
    locale: Locale;
    labels: Pick<Dictionary["cv"], "close" | "keywords">;
    ref: Ref<HTMLDialogElement>;
}

export default function CvDetailsModal({ item, locale, labels, ref }: CvDetailsModalProps) {
    const details = item?.details
    const meta = [item?.subtitle?.[locale], item?.period].filter(Boolean).join(" · ")

    return (
        <dialog ref={ref} className="modal modal-bottom sm:modal-middle" aria-labelledby="cv-details-title">
            <div className="modal-box flex max-w-lg flex-col gap-5 rounded-t-box bg-cv-paper p-0 font-normal text-black sm:rounded-box">
                <div className="flex items-start justify-between gap-4 bg-cv-dark px-6 py-5 text-cv-light">
                    <div className="flex flex-col gap-1">
                        <h2 id="cv-details-title" className="font-(family-name:--font-cv-heading) text-2xl font-bold">
                            {item?.label[locale]}
                        </h2>
                        {meta && <p className="text-cv-light/85">{meta}</p>}
                    </div>
                    <form method="dialog">
                        <button className="btn btn-ghost btn-circle btn-sm text-cv-light hover:bg-white/15" aria-label={labels.close}>
                            <FontAwesomeIcon icon={faXmark} className="text-lg" />
                        </button>
                    </form>
                </div>

                {details && (
                    <div className="flex flex-col gap-5 px-6 pb-6">
                        {details.summary[locale] && <p className="leading-relaxed">{details.summary[locale]}</p>}

                        {details.points && details.points[locale].length > 0 && (
                            <ul className="list-disc space-y-1 ps-5 marker:text-cv-side">
                                {details.points[locale].map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                        )}

                        {details.tags && details.tags.length > 0 && (
                            <ul aria-label={labels.keywords} className="flex flex-wrap gap-2">
                                {details.tags.map((tag) => (
                                    <li key={tag} className="badge border-none bg-cv-side text-cv-light">{tag}</li>
                                ))}
                            </ul>
                        )}

                        {details.links && details.links.length > 0 && (
                            <div className="flex flex-wrap gap-3">
                                {details.links.map((link) => (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn border-none bg-cv-dark text-cv-light hover:bg-cv-side"
                                    >
                                        <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                                        {link.label[locale]}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
            <form method="dialog" className="modal-backdrop">
                <button tabIndex={-1}>{labels.close}</button>
            </form>
        </dialog>
    )
}
