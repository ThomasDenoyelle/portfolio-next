"use client"

import type { Ref } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare, faXmark } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import type { Project } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get_dictionary";

type ProjectDetailsProps = {
    project: Project | null;
    locale: Locale;
    labels: Dictionary["projects"];
    ref: Ref<HTMLDialogElement>;
}

export default function ProjectDetails({ project, locale, labels, ref }: ProjectDetailsProps) {
    return (
        <dialog
            ref={ref}
            className="modal modal-end"
            aria-labelledby="project-details-title"
            onClose={(event) => event.currentTarget.querySelector("video")?.pause()}
        >
            <div className="modal-box w-full max-w-md sm:max-w-lg flex flex-col gap-6 p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                    <h2 id="project-details-title" className="font-poppins text-3xl font-bold">
                        {project?.title}
                    </h2>
                    <form method="dialog">
                        <button className="btn btn-ghost btn-circle btn-sm" aria-label={labels.closePanel}>
                            <FontAwesomeIcon icon={faXmark} className="text-lg" />
                        </button>
                    </form>
                </div>

                {project && (
                    <>
                        {project.video && (
                            <video
                                key={project.video.src}
                                src={project.video.src}
                                poster={project.video.poster}
                                aria-label={project.video.label[locale]}
                                className="w-full aspect-[1280/804] rounded-box bg-base-200 shadow"
                                controls
                                muted
                                playsInline
                                preload="none"
                            />
                        )}

                        {project.details.role && (
                            <p className="badge badge-soft badge-info border-line-accent text-primary">{project.details.role[locale]}</p>
                        )}

                        <p className="text-lg">{project.details.summary[locale]}</p>

                        {project.details.features[locale].length > 0 && (
                            <section aria-labelledby="project-details-features">
                                <h3 id="project-details-features" className="font-poppins text-xl font-bold pb-2">{labels.features}</h3>
                                <ul className="list-disc space-y-1 ps-5">
                                    {project.details.features[locale].map((feature) => (
                                        <li key={feature}>{feature}</li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {project.stack.length > 0 && (
                            <section aria-labelledby="project-details-stack">
                                <h3 id="project-details-stack" className="font-poppins text-xl font-bold pb-2">{labels.stack}</h3>
                                <ul className="flex flex-wrap gap-2">
                                    {project.stack.map((tech) => (
                                        <li key={tech} className="badge badge-soft badge-info border-line-accent text-primary">{tech}</li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        <div className="mt-auto flex flex-col gap-3">
                            {project.demo && (
                                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                                    {labels.visitSite}
                                </a>
                            )}
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className={`btn ${project.demo ? "btn-outline btn-primary" : "btn-primary"}`}>
                                <FontAwesomeIcon icon={faGithub} />
                                {project.linkLabel?.[locale] ?? labels.viewCode}
                            </a>
                            {project.links?.map((extra) => (
                                <a key={extra.href} href={extra.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-primary">
                                    <FontAwesomeIcon icon={faGithub} />
                                    {extra.label[locale]}
                                </a>
                            ))}
                        </div>
                    </>
                )}
            </div>
            <form method="dialog" className="modal-backdrop">
                <button tabIndex={-1}>{labels.close}</button>
            </form>
        </dialog>
    )
}
