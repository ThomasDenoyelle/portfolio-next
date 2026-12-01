"use client"

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ProjectsProps = {
    title: string;
    img: string;
    link: string;
    children?: React.ReactNode;
    delay?: number; 
}

export default function ProjectCard({title, img, link, delay = 0, children}: ProjectsProps) {
    const ref = useRef<HTMLDivElement>(null)
    const [visible, setVisible] = useState(false)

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
            <div className="card-body p-6">
                <h3 className="card-title font-poppins text-3xl">
                    {title}
                </h3>
            </div>
            <div className="group relative w-full border-t border-primary/10">
                <div className="relative aspect-video overflow-hidden">
                    <Image
                        src={img}
                        alt={`Capture d'écran du projet ${title}`}
                        fill
                        sizes="(min-width: 1152px) 540px, (min-width: 768px) 45vw, 90vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                </div>
                <div
                    className="absolute inset-0 flex flex-col p-6 justify-end bg-black/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 pointer-coarse:static pointer-coarse:opacity-100 pointer-coarse:bg-transparent"
                >
                    <div
                        className="translate-y-4 space-y-2 transition-transform duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0 pointer-coarse:translate-y-0"
                    >
                        <p className="text-white">{children}</p>
                        <a
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block text-xl font-bold text-white underline-offset-4 hover:underline focus-visible:underline"
                        >
                            Voir sur GitHub<span className="sr-only"> : {title}</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}