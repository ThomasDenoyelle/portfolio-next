export type Project = {
    title: string;
    img: string;
    link: string;
    demo?: string;
    description: string;
    stack: readonly string[];
    details: ProjectDetails;
}

export type ProjectDetails = {
    summary: string;
    features: readonly string[];
    role?: string;
}

export const personalProjects: readonly Project[] = [
    {
        title: "KanjiMori",
        img: "/projects/kanjimori.webp",
        link: "https://github.com/ThomasDenoyelle/KanjiMori",
        demo: "https://kanjimori.freeboxos.fr/",
        description: "Application de révision des kanji japonais",
        stack: ["Symfony 8", "API Platform", "Hono", "Kuromoji.js", "PostgreSQL", "Tailwind CSS", "DaisyUI", "PWA", "Docker"],
        details: {
            summary: "Site web de quiz pour réviser les kanji japonais, accompagné d’un microservice qui génère des fiches de vocabulaire à partir des kanji.",
            features: [
                "Quiz personnalisés et suivi de la progression",
                "Dossiers de quiz partagés entre utilisateurs",
                "API Hono qui génère des fiches de vocabulaire (lecture, traduction) avec Kuromoji.js et DeepL",
                "Application installable (PWA)",
            ],
        },
    },
    {
        title: "KanjiMori Mobile",
        img: "/projects/kanjimori_mobile.webp",
        link: "https://github.com/ThomasDenoyelle/kanjimori_mobile",
        description: "Application mobile de révision des kanji japonais",
        stack: ["Flutter", "Dart"],
        details: {
            summary: "Version mobile de KanjiMori, développée avec Flutter, pour réviser les kanji depuis son téléphone.",
            features: [],
        },
    },
    {
        title: "Portfolio",
        img: "/projects/portfolio-screen.webp",
        link: "https://github.com/ThomasDenoyelle/portfolio-next",
        description: "Site portfolio me présentant moi, mon parcours, mes réalisations et mes outils",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "DaisyUI"],
        details: {
            summary: "Le site que vous consultez : une vitrine de mon parcours, de mes projets et de mes compétences.",
            features: [
                "Données typées en TypeScript, rendues avec des composants réutilisables",
                "Accessible au clavier et aux lecteurs d’écran",
                "Images optimisées en WebP",
                "Intégration continue avec GitHub Actions et déploiement sur Vercel",
            ],
        },
    },
    {
        title: "FoodSaver",
        img: "/projects/foodSaver.webp",
        link: "https://github.com/ThomasDenoyelle/symfony-food",
        description: "Site web anti-gaspillage permettant de gérer son inventaire alimentaire et d’être alerté des aliments arrivant à expiration.",
        stack: ["Symfony", "Bootstrap"],
        details: {
            summary: "Site web anti-gaspillage pour gérer son inventaire alimentaire et consommer ses aliments avant qu’ils ne périment.",
            features: [
                "Inventaire du frigo avec quantités et dates de péremption",
                "Alertes sur les aliments périmés et ceux à consommer sous 3 jours",
            ],
        },
    },
]

export const universityProjects: readonly Project[] = [
    {
        title: "Colive",
        img: "/projects/colive.webp",
        link: "https://github.com/ThomasDenoyelle/Colive",
        description: "Site de colocation entre étudiant",
        stack: ["Symfony", "MySQL", "Bootstrap"],
        details: {
            summary: "Site de colocation pour étudiants en alternance, réalisé en équipe et déployé sur une machine virtuelle.",
            features: [
                "Messagerie entre colocataires",
                "Système d’avis",
                "Déploiement sur VM",
            ],
            role: "Projet d’équipe à 5 personnes",
        },
    },
    {
        title: "Steam Game Crud",
        img: "/projects/game_crud.webp",
        link: "https://github.com/ThomasDenoyelle/crud_game",
        description: "Site consultation de jeux vidéo avec un CRUD",
        stack: ["PHP"],
        details: {
            summary: "Site de consultation de jeux vidéo avec un CRUD complet en PHP.",
            features: [],
        },
    },
]
