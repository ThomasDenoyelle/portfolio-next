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
        title: { fr: "Baccalauréat Général", en: "French Baccalaureate" },
        place: "Lycée Léonard de Vinci - Soissons",
    },
    {
        id: "but",
        period: "2024 - 2027",
        title: { fr: "BUT Informatique", en: "Bachelor in Computer Science (BUT)" },
        place: "IUT RCC - Reims",
        description: {
            fr: "Développement web, bases de données et projets en équipe.",
            en: "Web development, databases and team projects.",
        },
    },
    {
        id: "dalival",
        period: "07/2025 - 08/2025",
        title: { fr: "Agent Pépiniériste", en: "Plant Nursery Worker" },
        place: "Dalival - Villers-Cotterêts",
        description: {
            fr: "Travail saisonnier : ébourgeonnage et désherbage en pépinière.",
            en: "Seasonal job: disbudding and weeding in a plant nursery.",
        },
    },
    {
        id: "olihost",
        period: "04/2026 - 05/2026",
        title: { fr: "Stage Symfony", en: "Symfony Internship" },
        place: "Olihost - Soissons",
        description: {
            fr: "Application web métier en Symfony et Twig pour une entreprise de désincarcération de personnes bloquées dans des ascenseurs.",
            en: "Business web application in Symfony and Twig for a company that rescues people trapped in elevators.",
        },
    },
]
