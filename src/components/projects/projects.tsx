import ProjectCard from "@/components/projects/project_card";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Projects() {
    return (
        <section className="flex flex-col min-h-screen justify-center items-center w-full px-10 pb-14 scroll-mt-24 overflow-x-clip" id={"projets"} aria-labelledby="projets-perso-title">
            <SectionTitle id="projets-perso-title" className="pb-10">Projets Personnels</SectionTitle>

            <div className="w-full max-w-6xl py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <ProjectCard title="Portfolio" img="/projects/portfolio-screen.webp" link="https://github.com/ThomasDenoyelle/portfolio-next">
                        Site portfolio me présentant moi, mon parcours, mes réalisations et mes outils
                    </ProjectCard>
                    <ProjectCard title="FoodSaver" img="/projects/foodSaver.webp" link="https://github.com/ThomasDenoyelle/symfony-food">
                        Site web anti-gaspillage permettant de gérer son inventaire alimentaire et d’être alerté des aliments arrivant à expiration.
                    </ProjectCard>
                    <ProjectCard title="KanjiMori" img="/projects/kanjimori.webp" link="https://github.com/ThomasDenoyelle/KanjiMori">
                        Application de révision des kanji japonais
                    </ProjectCard>
                    <ProjectCard title="KanjiMori Mobile" img="/projects/kanjimori_mobile.webp" link="https://github.com/ThomasDenoyelle/kanjimori_mobile">
                        Application mobile de révision des kanji japonais
                    </ProjectCard>
                </div>
            </div>


            <SectionTitle id="projets-univ-title" className="py-10">Projets Universitaires</SectionTitle>

            <div className="w-full max-w-6xl py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <ProjectCard title="Colive" img="/projects/colive.webp" link="https://github.com/ThomasDenoyelle/Colive">
                        Site de colocation entre étudiant
                    </ProjectCard>
                    <ProjectCard title="Steam Game Crud" img="/projects/game_crud.webp" link="https://github.com/ThomasDenoyelle/crud_game">
                        Site consultation de jeux vidéo avec un CRUD
                    </ProjectCard>
                </div>
            </div>
        </section>
    )
}