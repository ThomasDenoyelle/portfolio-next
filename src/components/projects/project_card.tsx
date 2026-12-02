"use client"

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get_dictionary";

const linkClass = "pointer-events-none inline-block text-lg sm:text-xl font-bold text-white underline-offset-4 hover:underline focus-visible:underline group-hover:pointer-events-auto group-has-focus-visible:pointer-events-auto group-data-[open=true]:pointer-events-auto"

type ProjectCardProps = {
    project: Project;
    locale: Locale;
    labels: Dictionary["projects"];
    onOpenDetails: () => void;
    delay?: number;
}

export default function ProjectCard({project, locale, labels, onOpenDetails, delay = 0}: ProjectCardProps) {
    const {title, img, link, linkLabel, links = [], demo, description, stack} = project
    const ref = useRef<HTMLDivElement>(null)
    const [visible, setVisible] = useState(false)
    const [open, setOpen] = useState(false)
    const detailsId = useId()

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.15 }
        )

        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    return (
        <div ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`card h-full shadow-lg rounded-lg bg-base-100/60 overflow-hidden transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 ${
                visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"
            }`}>
            <div className="card-body p-6 flex-row flex-wrap items-center justify-between gap-3">
                <h3 className="card-title font-poppins text-3xl">
                    {title}
                </h3>
                <button
                    type="button"
                    onClick={onOpenDetails}
                    aria-haspopup="dialog"
                    className="btn btn-outline btn-primary btn-sm"
                >
                    {labels.learnMore}<span className="sr-only"> {labels.about} {title}</span>
                </button>
            </div>
            <div data-open={open} className="group relative w-full border-t border-line">
                <div className="relative aspect-[1600/1047] overflow-hidden">
                    <Image
                        src={img}
                        alt={`${labels.screenshotAlt} ${title}`}
                        fill
                        sizes="(min-width: 1152px) 540px, (min-width: 768px) 45vw, 90vw"
                        className="object-contain transition-transform duration-500 group-hover:scale-105 group-data-[open=true]:scale-105"
                    />
                </div>
                <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    aria-expanded={open}
                    aria-controls={detailsId}
                    className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                >
                    <span className="sr-only">{open ? labels.hideDescription : labels.showDescription} {title}</span>
                </button>
                <div
                    id={detailsId}
                    className="pointer-events-none absolute inset-0 flex flex-col overflow-y-auto p-4 sm:p-6 bg-black/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-has-focus-visible:opacity-100 group-data-[open=true]:opacity-100"
                >
                    <div
                        className="mt-auto translate-y-4 space-y-3 transition-transform duration-300 group-hover:translate-y-0 group-has-focus-visible:translate-y-0 group-data-[open=true]:translate-y-0"
                    >
                        <p className="text-sm sm:text-base text-white">{description[locale]}</p>
                        {stack.length > 0 && (
                            <ul aria-label={`${labels.technologiesFor} ${title}`} className="flex flex-wrap gap-2">
                                {stack.map((tech) => (
                                    <li key={tech} className="badge badge-sm sm:badge-md border-line-strong bg-white/10 text-white">
                                        {tech}
                                    </li>
                                ))}
                            </ul>
                        )}
                        <div className="flex flex-wrap gap-x-6 gap-y-2">
                            {demo && (
                                <a href={demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                    {labels.visitSite}<span className="sr-only"> : {title}</span>
                                </a>
                            )}
                            <a href={link} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                {linkLabel?.[locale] ?? labels.viewOnGithub}<span className="sr-only"> : {title}</span>
                            </a>
                            {links.map((extra) => (
                                <a key={extra.href} href={extra.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                    {extra.label[locale]}<span className="sr-only"> : {title}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
