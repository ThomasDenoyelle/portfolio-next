export type Project = {
    title: string;
    img: string;
    link: string;
    description: string;
    stack: readonly string[];
}

export const personalProjects: readonly Project[] = [
    {
        title: "KanjiMori",
        img: "/projects/kanjimori.webp",
        link: "https://github.com/ThomasDenoyelle/KanjiMori",
        description: "Application de révision des kanji japonais",
        stack: ["Symfony 8", "API Platform", "Hono", "Kuromoji.js", "PostgreSQL", "Tailwind CSS", "DaisyUI", "PWA", "Docker"],
    },
    {
        title: "KanjiMori Mobile",
        img: "/projects/kanjimori_mobile.webp",
        link: "https://github.com/ThomasDenoyelle/kanjimori_mobile",
        description: "Application mobile de révision des kanji japonais",
        stack: ["Flutter", "Dart"],
    },
    {
        title: "Portfolio",
        img: "/projects/portfolio-screen.webp",
        link: "https://github.com/ThomasDenoyelle/portfolio-next",
        description: "Site portfolio me présentant moi, mon parcours, mes réalisations et mes outils",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "DaisyUI"],
    },
    {
        title: "FoodSaver",
        img: "/projects/foodSaver.webp",
        link: "https://github.com/ThomasDenoyelle/symfony-food",
        description: "Site web anti-gaspillage permettant de gérer son inventaire alimentaire et d’être alerté des aliments arrivant à expiration.",
        stack: ["Symfony", "Bootstrap"],
    },
]

export const universityProjects: readonly Project[] = [
    {
        title: "Colive",
        img: "/projects/colive.webp",
        link: "https://github.com/ThomasDenoyelle/Colive",
        description: "Site de colocation entre étudiant",
        stack: ["Symfony", "MySQL", "Bootstrap"],
    },
    {
        title: "Steam Game Crud",
        img: "/projects/game_crud.webp",
        link: "https://github.com/ThomasDenoyelle/crud_game",
        description: "Site consultation de jeux vidéo avec un CRUD",
        stack: ["PHP"],
    },
]
