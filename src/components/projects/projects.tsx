"use client"

import { useRef, useState } from "react";
import ProjectCard from "@/components/projects/project_card";
import ProjectDetails from "@/components/projects/project_details";
import SectionTitle from "@/components/ui/SectionTitle";
import { personalProjects, universityProjects, type Project } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get_dictionary";

type ProjectsProps = {
    locale: Locale;
    labels: Dictionary["projects"];
}

export default function Projects({ locale, labels }: ProjectsProps) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const [selected, setSelected] = useState<Project | null>(null)

    function openDetails(project: Project) {
        setSelected(project)
        dialogRef.current?.showModal()
    }

    return (
        <section className="flex flex-col min-h-screen justify-center items-center w-full px-10 pb-14 scroll-mt-24 overflow-x-clip" id={"projets"} aria-labelledby="projets-perso-title">
            <SectionTitle id="projets-perso-title" className="pb-10">{labels.personal}</SectionTitle>

            <div className="w-full max-w-6xl py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {personalProjects.map((project) => (
                        <ProjectCard key={project.title} project={project} locale={locale} labels={labels} onOpenDetails={() => openDetails(project)} />
                    ))}
                </div>
            </div>


            <SectionTitle id="projets-univ-title" className="py-10">{labels.university}</SectionTitle>

            <div className="w-full max-w-6xl py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {universityProjects.map((project) => (
                        <ProjectCard key={project.title} project={project} locale={locale} labels={labels} onOpenDetails={() => openDetails(project)} />
                    ))}
                </div>
            </div>

            <ProjectDetails ref={dialogRef} project={selected} locale={locale} labels={labels} />
        </section>
    )
}
