import { careerSteps, type CareerStep } from "@/data/career";
import { personalProjects, universityProjects, type Project } from "@/data/projects";
import { same, type Localized } from "@/i18n/config";


export type CvLink = {
    label: Localized;
    href: string;
}

export type CvDetails = {
    summary: Localized;
    points?: Localized<readonly string[]>;
    tags?: readonly string[];
    links?: readonly CvLink[];
}

export type CvItem = {
    id: string;
    label: Localized;
    subtitle?: Localized;
    period?: string;
    description?: Localized;
    details?: CvDetails;
}

export type CvGroup = {
    title: Localized;
    items: readonly CvItem[];
}

function pick<T>(list: readonly T[], match: (item: T) => boolean, name: string): T {
    const found = list.find(match)
    if (!found) throw new Error(`CV : « ${name} » est introuvable dans src/data.`)
    return found
}

const allProjects = [...personalProjects, ...universityProjects]

const githubLink: Localized = { fr: "Voir le code sur GitHub", en: "View the code on GitHub" }

function projectToCvItem(id: string, project: Project, subtitle: Localized, description: Localized): CvItem {
    const links: CvLink[] = [{ label: githubLink, href: project.link }]
    if (project.demo) links.unshift({ label: { fr: "Voir le site", en: "Visit the site" }, href: project.demo })

    return {
        id,
        label: same(project.title),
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
        subtitle: same(step.place),
        period: step.period,
        description: step.description,
        details: {
            summary: step.description ?? same(""),
            ...extra,
        },
    }
}

const findStep = (id: string) => pick(careerSteps, (s) => s.id === id, id)
const findProject = (title: string) => pick(allProjects, (p) => p.title === title, title)

export const cvHeader = {
    name: "Thomas Denoyelle",
    headline: { fr: "Recherche stage développement", en: "Looking for a development internship" },
    availability: { fr: "14 à 16 semaines, janvier - avril 2027", en: "14 to 16 weeks, January - April 2027" },
} satisfies { name: string; headline: Localized; availability: Localized }

export const cvContact: readonly CvLink[] = [
    { label: same("thom84.1206@gmail.com"), href: "mailto:thom84.1206@gmail.com" },
    { label: same("thomasdenoyelle.dev"), href: "https://thomasdenoyelle.dev" },
    { label: same("GitHub"), href: "https://github.com/ThomasDenoyelle" },
    { label: same("LinkedIn"), href: "https://www.linkedin.com/in/thomas-denoyelle-2198a42b9/" },
]

export const cvLocation: Localized = { fr: "Aisne (02)", en: "Aisne, France" }

export const cvPresentation: Localized = {
    fr: "Étudiant en 3ᵉ année de BUT Informatique, développeur web (PHP/Symfony, JavaScript), je recherche un stage de 14 à 16 semaines de janvier à avril 2027. Passionné par la création d’applications, j’ai déjà réalisé un stage en Symfony et plusieurs projets personnels déployés en ligne.",
    en: "Third-year Computer Science student (BUT) and web developer (PHP/Symfony, JavaScript), I am looking for a 14 to 16-week internship from January to April 2027. Passionate about building applications, I have already completed a Symfony internship and deployed several personal projects online.",
}

export const cvRealisations: readonly CvItem[] = [
    projectToCvItem(
        "kanjimori",
        findProject("KanjiMori"),
        { fr: "Quiz pour apprendre le japonais", en: "Quizzes to learn Japanese" },
        {
            fr: "Site web de quiz pour réviser les kanji : quiz personnalisés, dossiers partagés, suivi de progression. Symfony, PostgreSQL, Tailwind CSS, Docker.",
            en: "Quiz website to review kanji: custom quizzes, shared folders, progress tracking. Symfony, PostgreSQL, Tailwind CSS, Docker.",
        },
    ),
    {
        id: "goofy-hunt",
        label: same("Goofy Hunt"),
        subtitle: { fr: "Projet d’équipe (5 pers.)", en: "Team project (5 people)" },
        period: "2026",
        description: {
            fr: "Développement et déploiement d’une application web de gestion de chasses au trésor, avec une partie conception en Symfony (PHP) et une partie jeu en React (TypeScript).",
            en: "Development and deployment of a web app to manage treasure hunts, with a design side in Symfony (PHP) and a game side in React (TypeScript).",
        },
        details: {
            summary: {
                fr: "Application web de gestion de chasses au trésor : une partie conception en Symfony (PHP) et une partie jeu en React (TypeScript), développée et déployée en équipe de 5.",
                en: "Web app to manage treasure hunts: a design side in Symfony (PHP) and a game side in React (TypeScript), built and deployed by a team of 5.",
            },
            points: {
                fr: [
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
                en: [
                    "Set up the back-end repository and the Docker environment",
                    "Symfony: navigation bar, user search, avatar management",
                    "Symfony: JWT authentication and CORS configuration",
                    "Symfony: review and riddle processors, API operations for player groups",
                    "Symfony: email address verification and checks on unverified accounts",
                    "React: authentication context with the JWT token",
                    "React: home page, profiles, review modals, logout",
                    "React: team game and group results page",
                    "Production configuration",
                ],
            },
            tags: ["Symfony", "API Platform", "PHP", "React", "TypeScript", "JWT", "Docker"],
            links: [
                { label: { fr: "Code du back (Symfony)", en: "Back-end code (Symfony)" }, href: "https://github.com/ThomasDenoyelle/Goofy-Hunt-Back" },
                { label: { fr: "Code du front (React)", en: "Front-end code (React)" }, href: "https://github.com/ThomasDenoyelle/Goofy-Hunt-Front" },
            ],
        },
    },
    {
        id: "generateur-api",
        label: same("Générateur API"),
        subtitle: { fr: "Vocabulaire japonais", en: "Japanese vocabulary" },
        description: {
            fr: "API Hono : fiches de vocabulaire depuis des kanji (lecture, traduction). DeepL + dictionnaire auto-enrichi.",
            en: "Hono API: vocabulary cards from kanji (reading, translation). DeepL + self-enriching dictionary.",
        },
        details: {
            summary: {
                fr: "Microservice Hono, séparé de KanjiMori mais connecté à lui, qui génère des fiches de vocabulaire (lecture, traduction) à partir des kanji.",
                en: "Hono microservice, separate from KanjiMori but connected to it, that generates vocabulary cards (reading, translation) from kanji.",
            },
            points: {
                fr: [
                    "Fiches de vocabulaire générées depuis les kanji",
                    "Traduction avec DeepL",
                    "Dictionnaire auto-enrichi",
                ],
                en: [
                    "Vocabulary cards generated from kanji",
                    "Translation with DeepL",
                    "Self-enriching dictionary",
                ],
            },
            tags: ["Hono", "Node.js", "TypeScript", "Prisma", "Kuromoji.js", "DeepL"],
            links: [{ label: githubLink, href: "https://github.com/ThomasDenoyelle/generateur-api" }],
        },
    },
]

export const cvExperiences: readonly CvItem[] = [
    careerToCvItem("stage-olihost", findStep("olihost"), {
        summary: {
            fr: "Développement du back-office d’une application web métier pour une entreprise de désincarcération de personnes bloquées dans des ascenseurs. Leur application existante datait (PHP 5.2) et l’entreprise avait élargi les types d’appareils pris en charge.",
            en: "Development of the back office of a business web application for a company that rescues people trapped in elevators. Their existing application was outdated (PHP 5.2) and the company had extended the types of equipment it handles.",
        },
        points: {
            fr: [
                "Pages de gestion des secteurs d’intervention",
                "Pages de gestion des types de documents",
                "Questionnaires d’intervention, avec de l’AJAX pour une gestion fluide",
                "Daily scrum avec l’équipe",
            ],
            en: [
                "Pages to manage service areas",
                "Pages to manage document types",
                "Intervention forms, using AJAX for a smooth experience",
                "Daily scrum with the team",
            ],
        },
        tags: ["Symfony", "Twig", "AJAX"],
    }),
    careerToCvItem("dalival", findStep("dalival")),
]

export const cvFormations: readonly CvItem[] = [
    careerToCvItem("bac", findStep("bac"), {
        summary: {
            fr: "BAC général avec les spécialités Mathématiques et NSI (Numérique et sciences informatiques).",
            en: "French general baccalaureate, majoring in Mathematics and Computer Science (NSI).",
        },
        tags: ["Maths", "NSI"],
    }),
    careerToCvItem("but", findStep("but"), {
        points: {
            fr: [
                "Développement web",
                "Bases de données : SQL et SGBDR",
                "Projets en équipe sur plusieurs semaines",
                "Projets de création d’entreprise",
                "Algorithmique et optimisation",
                "Programmation orientée objet",
                "Bases de la qualité de code",
            ],
            en: [
                "Web development",
                "Databases: SQL and RDBMS",
                "Team projects over several weeks",
                "Business creation projects",
                "Algorithms and optimization",
                "Object-oriented programming",
                "Code quality basics",
            ],
        },
    }),
]

export const cvLanguages: readonly CvItem[] = [
    { id: "francais", label: { fr: "Français", en: "French" }, subtitle: { fr: "Natif", en: "Native" } },
    {
        id: "anglais",
        label: { fr: "Anglais", en: "English" },
        subtitle: same("B2"),
        details: {
            summary: {
                fr: "Niveau travaillé en cours avec la plateforme Altissia.",
                en: "Level worked on in class with the Altissia platform.",
            },
        },
    },
]

export const cvStack: readonly CvGroup[] = [
    {
        title: same("Front"),
        items: [
            {
                id: "react-next",
                label: same("React / Next.js"),
                details: {
                    summary: {
                        fr: "La partie jeu de Goofy Hunt en React, et ce portfolio en Next.js.",
                        en: "The game side of Goofy Hunt in React, and this portfolio in Next.js.",
                    },
                    tags: ["Goofy Hunt", "Portfolio"],
                },
            },
            {
                id: "html-css",
                label: same("HTML / CSS"),
                details: {
                    summary: {
                        fr: "La base de tous mes projets web, avec Tailwind CSS, DaisyUI et Bootstrap.",
                        en: "The foundation of all my web projects, with Tailwind CSS, DaisyUI and Bootstrap.",
                    },
                    tags: ["Tailwind CSS", "DaisyUI", "Bootstrap"],
                },
            },
            {
                id: "js-ts",
                label: same("JS / TypeScript"),
                details: {
                    summary: {
                        fr: "TypeScript sur la partie React de Goofy Hunt, sur le Générateur API et sur ce portfolio.",
                        en: "TypeScript on the React side of Goofy Hunt, on Générateur API and on this portfolio.",
                    },
                    tags: ["Goofy Hunt", "Générateur API", "Portfolio"],
                },
            },
        ],
    },
    {
        title: same("Back"),
        items: [
            {
                id: "php-symfony",
                label: same("PHP / Symfony"),
                details: {
                    summary: {
                        fr: "Mon framework principal : stage chez Olihost et la plupart de mes projets.",
                        en: "My main framework: my internship at Olihost and most of my projects.",
                    },
                    tags: ["Olihost", "KanjiMori", "Goofy Hunt", "Colive", "FoodSaver"],
                },
            },
            {
                id: "hono-api",
                label: same("Hono / API"),
                details: {
                    summary: {
                        fr: "Le microservice Hono qui génère les fiches de vocabulaire de KanjiMori, et l’API Symfony de Goofy Hunt (JWT, CORS).",
                        en: "The Hono microservice that generates KanjiMori's vocabulary cards, and the Symfony API of Goofy Hunt (JWT, CORS).",
                    },
                    tags: ["Générateur API", "Goofy Hunt"],
                },
            },
        ],
    },
    {
        title: { fr: "Outils", en: "Tools" },
        items: [
            {
                id: "docker-git",
                label: same("Docker / Git"),
                details: {
                    summary: {
                        fr: "KanjiMori est conteneurisé avec Docker, et j’ai mis en place l’environnement Docker de Goofy Hunt. Tous mes projets sont versionnés avec Git.",
                        en: "KanjiMori is containerized with Docker, and I set up the Docker environment of Goofy Hunt. All my projects are versioned with Git.",
                    },
                    tags: ["KanjiMori", "Goofy Hunt"],
                },
            },
            {
                id: "gitlab-github",
                label: same("GitLab / GitHub"),
                details: {
                    summary: {
                        fr: "GitLab à l’université pour la majorité des TP et TD, GitHub pour mes projets personnels.",
                        en: "GitLab at university for most lab work and tutorials, GitHub for my personal projects.",
                    },
                    links: [{ label: { fr: "Mon GitHub", en: "My GitHub" }, href: "https://github.com/ThomasDenoyelle" }],
                },
            },
            {
                id: "figma-canva",
                label: same("Figma / Canva"),
                details: {
                    summary: {
                        fr: "Figma pour la création d’un logo, Canva pour les maquettes de Goofy Hunt.",
                        en: "Figma to design a logo, Canva for the Goofy Hunt mockups.",
                    },
                },
            },
        ],
    },
    {
        title: { fr: "BDD", en: "DB" },
        items: [
            {
                id: "sql-mongodb",
                label: same("SQL / MongoDB"),
                details: {
                    summary: {
                        fr: "SQL dans tous mes projets Symfony, MongoDB découvert en TP.",
                        en: "SQL in all my Symfony projects, MongoDB discovered in lab work.",
                    },
                },
            },
            {
                id: "postgres-mysql",
                label: same("PostgreSQL / MySQL"),
                details: {
                    summary: {
                        fr: "PostgreSQL pour KanjiMori, MySQL pour Colive.",
                        en: "PostgreSQL for KanjiMori, MySQL for Colive.",
                    },
                    tags: ["KanjiMori", "Colive"],
                },
            },
            {
                id: "prisma-doctrine",
                label: same("Prisma / Doctrine"),
                details: {
                    summary: {
                        fr: "Doctrine dans mes projets Symfony. Prisma dans le Générateur API, et avec Next.js au début d’un projet qui a ensuite changé de stack.",
                        en: "Doctrine in my Symfony projects. Prisma in Générateur API, and with Next.js at the start of a project that later changed stack.",
                    },
                    tags: ["Générateur API"],
                },
            },
        ],
    },
    {
        title: { fr: "Autres", en: "Other" },
        items: [
            {
                id: "dart-flutter",
                label: same("Dart / Flutter"),
                details: {
                    summary: {
                        fr: "KanjiMori Mobile, la version mobile de KanjiMori.",
                        en: "KanjiMori Mobile, the mobile version of KanjiMori.",
                    },
                    tags: ["KanjiMori Mobile"],
                },
            },
            {
                id: "cpp-python",
                label: same("C++ / Python"),
                details: {
                    summary: {
                        fr: "Python en cours depuis le lycée, C++ en cours à l’IUT.",
                        en: "Python in class since high school, C++ in class at the IUT.",
                    },
                },
            },
            {
                id: "agile-scrum",
                label: same("Agile / Scrum"),
                details: {
                    summary: {
                        fr: "En projets d’équipe et pendant mon stage, avec des daily scrum.",
                        en: "In team projects and during my internship, with daily scrums.",
                    },
                },
            },
            {
                id: "power-bi",
                label: same("Power BI"),
                details: {
                    summary: {
                        fr: "Utilisé sur un projet de cours autour de SQL.",
                        en: "Used on a class project about SQL.",
                    },
                },
            },
        ],
    },
]

const withFriends: Localized = { fr: "Je joue avec mes amis, pour le plaisir.", en: "I play with friends, just for fun." }

export const cvInterests: readonly CvItem[] = [
    {
        id: "course",
        label: { fr: "Course à pied", en: "Running" },
        details: {
            summary: {
                fr: "Je cours depuis février 2025 et je participe à des courses.",
                en: "I have been running since February 2025 and I take part in races.",
            },
        },
    },
    {
        id: "tennis",
        label: same("Tennis"),
        details: { summary: withFriends },
    },
    {
        id: "ping-pong",
        label: { fr: "Ping-pong", en: "Table tennis" },
        details: { summary: withFriends },
    },
    {
        id: "randonnee",
        label: { fr: "Randonnée", en: "Hiking" },
        details: {
            summary: {
                fr: "Je randonne avec mes amis. J’ai déjà relié Reims à Châlons-en-Champagne à pied deux fois, soit 54 km.",
                en: "I go hiking with friends. I have walked from Reims to Châlons-en-Champagne twice, a 54 km trip.",
            },
        },
    },
]
