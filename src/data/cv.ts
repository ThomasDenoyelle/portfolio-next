import { careerSteps, type CareerStep } from "@/data/career";
import { personalProjects, universityProjects, type Project } from "@/data/projects";


export type CvLink = {
    label: string;
    href: string;
}

export type CvDetails = {
    summary: string;
    points?: readonly string[];
    tags?: readonly string[];
    links?: readonly CvLink[];
}

export type CvItem = {
    id: string;
    label: string;
    subtitle?: string;
    period?: string;
    description?: string;
    details?: CvDetails;
}

export type CvGroup = {
    title: string;
    items: readonly CvItem[];
}

function pick<T>(list: readonly T[], match: (item: T) => boolean, name: string): T {
    const found = list.find(match)
    if (!found) throw new Error(`CV : « ${name} » est introuvable dans src/data.`)
    return found
}

const allProjects = [...personalProjects, ...universityProjects]

function projectToCvItem(id: string, project: Project, subtitle: string, description: string): CvItem {
    const links: CvLink[] = [{ label: "Voir le code sur GitHub", href: project.link }]
    if (project.demo) links.unshift({ label: "Voir le site", href: project.demo })

    return {
        id,
        label: project.title,
        subtitle,
        description,
        details: {
            summary: project.details.summary,
            points: project.details.features,
            tags: project.stack,
            links,
        },
    }
}

function careerToCvItem(id: string, step: CareerStep, extra?: Partial<CvDetails>): CvItem {
    return {
        id,
        label: step.title,
        subtitle: step.place,
        period: step.period,
        description: step.description,
        details: {
            summary: step.description ?? "",
            ...extra,
        },
    }
}

const findStep = (title: string) => pick(careerSteps, (s) => s.title === title, title)
const findProject = (title: string) => pick(allProjects, (p) => p.title === title, title)

export const cvHeader = {
    name: "Thomas Denoyelle",
    headline: "Recherche stage développement",
    availability: "14 à 16 semaines, janvier - avril 2027",
} as const

export const cvContact: readonly CvLink[] = [
    { label: "thom84.1206@gmail.com", href: "mailto:thom84.1206@gmail.com" },
    { label: "thomasdenoyelle.dev", href: "https://thomasdenoyelle.dev" },
    { label: "GitHub", href: "https://github.com/ThomasDenoyelle" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/thomas-denoyelle-2198a42b9/" },
]

export const cvLocation = "Aisne (02)"

export const cvPresentation =
    "Étudiant en 3ᵉ année de BUT Informatique, développeur web (PHP/Symfony, JavaScript), je recherche un stage de 14 à 16 semaines de janvier à avril 2027. Passionné par la création d’applications, j’ai déjà réalisé un stage en Symfony et plusieurs projets personnels déployés en ligne."

export const cvRealisations: readonly CvItem[] = [
    projectToCvItem(
        "kanjimori",
        findProject("KanjiMori"),
        "Quiz pour apprendre le japonais",
        "Site web de quiz pour réviser les kanji : quiz personnalisés, dossiers partagés, suivi de progression. Symfony, PostgreSQL, Tailwind CSS, Docker.",
    ),
    {
        id: "goofy-hunt",
        label: "Goofy Hunt",
        subtitle: "Projet d’équipe (5 pers.)",
        period: "2026",
        description: "Développement et déploiement d’une application web de gestion de chasses au trésor, avec une partie conception en Symfony (PHP) et une partie jeu en React (TypeScript).",
        details: {
            summary: "Application web de gestion de chasses au trésor : une partie conception en Symfony (PHP) et une partie jeu en React (TypeScript), développée et déployée en équipe de 5.",
            points: [
                "Initialisation du dépôt back et de l’environnement Docker",
                "Symfony : barre de navigation, recherche d’utilisateurs, gestion des avatars",
                "Symfony : authentification JWT et configuration CORS",
                "Symfony : processeurs des avis et des énigmes, opérations API des groupes de joueurs",
                "Symfony : vérification des adresses e-mail et contrôle des comptes non vérifiés",
                "React : contexte d’authentification avec le token JWT",
                "React : page d’accueil, profils, modales d’avis, déconnexion",
                "React : jeu en équipe et page de résultats d’un groupe",
                "Configuration de production",
            ],
            tags: ["Symfony", "PHP", "React", "TypeScript", "JWT", "Docker"],
            links: [
                { label: "Code du back (Symfony)", href: "https://github.com/ThomasDenoyelle/Goofy-Hunt-Back" },
                { label: "Code du front (React)", href: "https://github.com/ThomasDenoyelle/Goofy-Hunt-Front" },
            ],
        },
    },
    {
        id: "generateur-api",
        label: "Générateur API",
        subtitle: "Vocabulaire japonais",
        description: "API Hono : fiches de vocabulaire depuis des kanji (lecture, traduction). DeepL + dictionnaire auto-enrichi.",
        details: {
            summary: "Microservice Hono, séparé de KanjiMori mais connecté à lui, qui génère des fiches de vocabulaire (lecture, traduction) à partir des kanji.",
            points: [
                "Fiches de vocabulaire générées depuis les kanji",
                "Traduction avec DeepL",
                "Dictionnaire auto-enrichi",
            ],
            tags: ["Hono", "Node.js", "TypeScript", "Prisma", "Kuromoji.js", "DeepL"],
            links: [{ label: "Voir le code sur GitHub", href: "https://github.com/ThomasDenoyelle/generateur-api" }],
        },
    },
]

export const cvExperiences: readonly CvItem[] = [
    careerToCvItem("stage-olihost", findStep("Stage Symfony"), {
        summary: "Développement du back-office d’une application web métier pour une entreprise de désincarcération de personnes bloquées dans des ascenseurs. Leur application existante datait (PHP 5.2) et l’entreprise avait élargi les types d’appareils pris en charge.",
        points: [
            "Pages de gestion des secteurs d’intervention",
            "Pages de gestion des types de documents",
            "Questionnaires d’intervention, avec de l’AJAX pour une gestion fluide",
            "Daily scrum avec l’équipe",
        ],
        tags: ["Symfony", "Twig", "AJAX"],
    }),
    careerToCvItem("dalival", findStep("Agent Pépiniériste")),
]

export const cvFormations: readonly CvItem[] = [
    careerToCvItem("bac", findStep("Baccalauréat Général"), {
        summary: "BAC général avec les spécialités Mathématiques et NSI (Numérique et sciences informatiques).",
        tags: ["Mathématiques", "NSI"],
    }),
    careerToCvItem("but", findStep("BUT Informatique"), {
        points: [
            "Développement web",
            "Bases de données : SQL et SGBDR",
            "Projets en équipe sur plusieurs semaines",
            "Projets de création d’entreprise",
            "Algorithmique et optimisation",
            "Programmation orientée objet",
            "Bases de la qualité de code",
        ],
    }),
]

export const cvLanguages: readonly CvItem[] = [
    { id: "francais", label: "Français", subtitle: "Natif" },
    {
        id: "anglais",
        label: "Anglais",
        subtitle: "B2",
        details: { summary: "Niveau travaillé en cours avec la plateforme Altissia." },
    },
]

export const cvStack: readonly CvGroup[] = [
    {
        title: "Front",
        items: [
            {
                id: "react-next",
                label: "React / Next.js",
                details: {
                    summary: "La partie jeu de Goofy Hunt en React, et ce portfolio en Next.js.",
                    tags: ["Goofy Hunt", "Portfolio"],
                },
            },
            {
                id: "html-css",
                label: "HTML / CSS",
                details: {
                    summary: "La base de tous mes projets web, avec Tailwind CSS, DaisyUI et Bootstrap.",
                    tags: ["Tailwind CSS", "DaisyUI", "Bootstrap"],
                },
            },
            {
                id: "js-ts",
                label: "JS / TypeScript",
                details: {
                    summary: "TypeScript sur la partie React de Goofy Hunt, sur le Générateur API et sur ce portfolio.",
                    tags: ["Goofy Hunt", "Générateur API", "Portfolio"],
                },
            },
        ],
    },
    {
        title: "Back",
        items: [
            {
                id: "php-symfony",
                label: "PHP / Symfony",
                details: {
                    summary: "Mon framework principal : stage chez Olihost et la plupart de mes projets.",
                    tags: ["Olihost", "KanjiMori", "Goofy Hunt", "Colive", "FoodSaver"],
                },
            },
            {
                id: "hono-api",
                label: "Hono / API",
                details: {
                    summary: "Le microservice Hono qui génère les fiches de vocabulaire de KanjiMori, et l’API Symfony de Goofy Hunt (JWT, CORS).",
                    tags: ["Générateur API", "Goofy Hunt"],
                },
            },
        ],
    },
    {
        title: "Outils",
        items: [
            {
                id: "docker-git",
                label: "Docker / Git",
                details: {
                    summary: "KanjiMori est conteneurisé avec Docker, et j’ai mis en place l’environnement Docker de Goofy Hunt. Tous mes projets sont versionnés avec Git.",
                    tags: ["KanjiMori", "Goofy Hunt"],
                },
            },
            {
                id: "gitlab-github",
                label: "GitLab / GitHub",
                details: {
                    summary: "GitLab à l’université pour la majorité des TP et TD, GitHub pour mes projets personnels.",
                    links: [{ label: "Mon GitHub", href: "https://github.com/ThomasDenoyelle" }],
                },
            },
            {
                id: "figma-canva",
                label: "Figma / Canva",
                details: {
                    summary: "Figma pour la création d’un logo, Canva pour les maquettes de Goofy Hunt.",
                },
            },
        ],
    },
    {
        title: "BDD",
        items: [
            {
                id: "sql-mongodb",
                label: "SQL / MongoDB",
                details: {
                    summary: "SQL dans tous mes projets Symfony, MongoDB découvert en TP.",
                },
            },
            {
                id: "postgres-mysql",
                label: "PostgreSQL / MySQL",
                details: {
                    summary: "PostgreSQL pour KanjiMori, MySQL pour Colive.",
                    tags: ["KanjiMori", "Colive"],
                },
            },
            {
                id: "prisma-doctrine",
                label: "Prisma / Doctrine",
                details: {
                    summary: "Doctrine dans mes projets Symfony. Prisma dans le Générateur API, et avec Next.js au début d’un projet qui a ensuite changé de stack.",
                    tags: ["Générateur API"],
                },
            },
        ],
    },
    {
        title: "Autres",
        items: [
            {
                id: "dart-flutter",
                label: "Dart / Flutter",
                details: {
                    summary: "KanjiMori Mobile, la version mobile de KanjiMori.",
                    tags: ["KanjiMori Mobile"],
                },
            },
            {
                id: "cpp-python",
                label: "C++ / Python",
                details: { summary: "Python en cours depuis le lycée, C++ en cours à l’IUT." },
            },
            {
                id: "agile-scrum",
                label: "Agile / Scrum",
                details: { summary: "En projets d’équipe et pendant mon stage, avec des daily scrum." },
            },
            {
                id: "power-bi",
                label: "Power BI",
                details: { summary: "Utilisé sur un projet de cours autour de SQL." },
            },
        ],
    },
]

export const cvInterests: readonly CvItem[] = [
    {
        id: "course",
        label: "Course à pied",
        details: { summary: "Je cours depuis février 2025 et je participe à des courses." },
    },
    {
        id: "tennis",
        label: "Tennis",
        details: { summary: "Je joue avec mes amis, pour le plaisir." },
    },
    {
        id: "ping-pong",
        label: "Ping-pong",
        details: { summary: "Je joue avec mes amis, pour le plaisir." },
    },
    {
        id: "randonnee",
        label: "Randonnée",
        details: {
            summary: "Je randonne avec mes amis. J’ai déjà relié Reims à Châlons-en-Champagne à pied deux fois, soit 54 km.",
        },
    },
]
