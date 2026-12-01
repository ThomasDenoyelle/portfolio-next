import ProjectCard from "@/components/projects/project_card";
import SectionTitle from "@/components/ui/SectionTitle";
import { personalProjects, universityProjects } from "@/data/projects";

export default function Projects() {
    return (
        <section className="flex flex-col min-h-screen justify-center items-center w-full px-10 pb-14 scroll-mt-24 overflow-x-clip" id={"projets"} aria-labelledby="projets-perso-title">
            <SectionTitle id="projets-perso-title" className="pb-10">Projets Personnels</SectionTitle>

            <div className="w-full max-w-6xl py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {personalProjects.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>
            </div>


            <SectionTitle id="projets-univ-title" className="py-10">Projets Universitaires</SectionTitle>

            <div className="w-full max-w-6xl py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {universityProjects.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>
            </div>
        </section>
    )
}
