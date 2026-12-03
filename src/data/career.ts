import type { Localized } from "@/i18n/config";

export type CareerStep = {
    id: string;
    period: string;
    title: Localized;
    place: string;
    description?: Localized;
}

export const careerSteps: readonly CareerStep[] = [
    {
        id: "bac",
        period: "2021 - 2024",
        title: { fr: "Baccalauréat Général", en: "French Baccalaureate", ja: "バカロレア（フランスの高校卒業資格）" },
        place: "Lycée Léonard de Vinci - Soissons",
    },
    {
        id: "but",
        period: "2024 - 2027",
        title: { fr: "BUT Informatique", en: "Bachelor in Computer Science (BUT)", ja: "情報学 技術学士課程（BUT）" },
        place: "IUT RCC - Reims",
        description: {
            fr: "Développement web, bases de données et projets en équipe.",
            en: "Web development, databases and team projects.",
            ja: "Web開発、データベース、チームでのプロジェクト。",
        },
    },
    {
        id: "dalival",
        period: "07/2025 - 08/2025",
        title: { fr: "Agent Pépiniériste", en: "Plant Nursery Worker", ja: "苗木園スタッフ" },
        place: "Dalival - Villers-Cotterêts",
        description: {
            fr: "Travail saisonnier : ébourgeonnage et désherbage en pépinière.",
            en: "Seasonal job: disbudding and weeding in a plant nursery.",
            ja: "季節労働：苗木園での芽かきと除草作業。",
        },
    },
    {
        id: "olihost",
        period: "04/2026 - 05/2026",
        title: { fr: "Stage Symfony", en: "Symfony Internship", ja: "Symfonyインターンシップ" },
        place: "Olihost - Soissons",
        description: {
            fr: "Application web métier en Symfony et Twig pour une entreprise de désincarcération de personnes bloquées dans des ascenseurs.",
            en: "Business web application in Symfony and Twig for a company that rescues people trapped in elevators.",
            ja: "エレベーターに閉じ込められた人の救出を行う企業向けに、SymfonyとTwigで業務用Webアプリケーションを開発。",
        },
    },
]
