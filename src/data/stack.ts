import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
    faAngular,
    faBootstrap, faClaude, faCss3,
    faDocker,
    faFlutter,
    faGithub, faGitlab, faGolang, faHtml5, faJs,
    faLinux, faNodeJs,
    faPhp, faReact, faSlack, faSvelte, faSymfony,
    faTailwindCss,
    faTypescript
} from "@fortawesome/free-brands-svg-icons";
import {
    faChartColumn, faDatabase, faLaptopCode, faRoute, faScrewdriverWrench, faServer, faSpider, faTable
} from "@fortawesome/free-solid-svg-icons";
import type { Localized } from "@/i18n/config";
import { faDaisyui, faDart, faDoctrine, faHono, faMongodb, faPhpstorm, faPrisma, faVscode, faWebgl } from "@/components/stack/brand_icons";

export type StackItem = {
    name: string;
    icon: IconDefinition;
    learning?: boolean;
}

export type StackCategory = {
    title: Localized;
    icon: IconDefinition;
    items: readonly StackItem[];
}

export const stackCategories: readonly StackCategory[] = [
    {
        title: { fr: "Front-End", en: "Front-End", ja: "フロントエンド" },
        icon: faLaptopCode,
        items: [
            { name: "HTML", icon: faHtml5 },
            { name: "CSS", icon: faCss3 },
            { name: "JavaScript", icon: faJs },
            { name: "TypeScript", icon: faTypescript },
            { name: "React / Next.js", icon: faReact },
            { name: "Flutter", icon: faFlutter },
            { name: "Dart", icon: faDart },
            { name: "Bootstrap", icon: faBootstrap },
            { name: "Tailwind CSS", icon: faTailwindCss },
            { name: "DaisyUI", icon: faDaisyui },
            { name: "Angular", icon: faAngular, learning: true },
            { name: "Svelte", icon: faSvelte, learning: true },
            { name: "WebGL", icon: faWebgl, learning: true },
        ],
    },
    {
        title: { fr: "Back-End", en: "Back-End", ja: "バックエンド" },
        icon: faServer,
        items: [
            { name: "PHP", icon: faPhp },
            { name: "Symfony", icon: faSymfony },
            { name: "API Platform", icon: faSpider },
            { name: "Node.js", icon: faNodeJs },
            { name: "Hono", icon: faHono },
            { name: "Go", icon: faGolang, learning: true },
            { name: "Chi", icon: faRoute, learning: true },
        ],
    },
    {
        title: { fr: "Outils", en: "Tools", ja: "ツール" },
        icon: faScrewdriverWrench,
        items: [
            { name: "Docker", icon: faDocker },
            { name: "GitHub", icon: faGithub },
            { name: "GitLab", icon: faGitlab },
            { name: "Linux", icon: faLinux },
            { name: "VS Code", icon: faVscode },
            { name: "PhpStorm", icon: faPhpstorm },
            { name: "Slack", icon: faSlack },
            { name: "Claude Code", icon: faClaude },
            { name: "Power BI", icon: faChartColumn, learning: true },
        ],
    },
    {
        title: { fr: "Base de données", en: "Databases", ja: "データベース" },
        icon: faDatabase,
        items: [
            { name: "SQL", icon: faTable },
            { name: "MySQL / PostgreSQL", icon: faDatabase },
            { name: "Doctrine", icon: faDoctrine },
            { name: "Prisma", icon: faPrisma },
            { name: "MongoDB", icon: faMongodb, learning: true },
        ],
    },
]
