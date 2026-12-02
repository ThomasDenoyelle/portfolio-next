export type CareerStep = {
    period: string;
    title: string;
    place: string;
    description?: string;
}

export const careerSteps: readonly CareerStep[] = [
    {
        period: "2021 - 2024",
        title: "Baccalauréat Général",
        place: "Lycée Léonard de Vinci - Soissons",
    },
    {
        period: "2024 - 2027",
        title: "BUT Informatique",
        place: "IUT RCC - Reims",
        description: "Développement web, bases de données et projets en équipe.",
    },
    {
        period: "07/2025 - 08/2025",
        title: "Agent Pépiniériste",
        place: "Dalival - Villers-Cotterêts",
        description: "Travail saisonnier : ébourgeonnage et désherbage en pépinière.",
    },
    {
        period: "04/2026 - 05/2026",
        title: "Stage Symfony",
        place: "Olihost - Soissons",
        description: "Application web métier en Symfony et Twig pour une entreprise de désincarcération de personnes bloquées dans des ascenseurs.",
    },
]
