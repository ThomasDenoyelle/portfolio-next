import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
    faAngular,
    faBootstrap, faCss3,
    faDocker,
    faFlutter,
    faGithub, faGitlab, faGolang, faHtml5, faJs,
    faLinux, faNodeJs,
    faPhp, faReact, faSlack, faSvelte, faSymfony,
    faTailwindCss,
    faTypescript
} from "@fortawesome/free-brands-svg-icons";
import { faDatabase, faSpider, faTable } from "@fortawesome/free-solid-svg-icons";
import { faDaisyui, faDart, faDoctrine, faHono, faPhpstorm, faVscode } from "@/components/stack/brand_icons";

export type StackItem = {
    name: string;
    icon: IconDefinition;
    learning?: boolean;
}

export type StackCategory = {
    title: string;
    items: readonly StackItem[];
}

export const stackCategories: readonly StackCategory[] = [
    {
        title: "Front-End",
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
        ],
    },
    {
        title: "Back-End",
        items: [
            { name: "PHP", icon: faPhp },
            { name: "Symfony", icon: faSymfony },
            { name: "API Platform", icon: faSpider },
            { name: "Node.js", icon: faNodeJs },
            { name: "Hono", icon: faHono },
            { name: "Go", icon: faGolang, learning: true },
        ],
    },
    {
        title: "Outils",
        items: [
            { name: "Docker", icon: faDocker },
            { name: "GitHub", icon: faGithub },
            { name: "GitLab", icon: faGitlab },
            { name: "Linux", icon: faLinux },
            { name: "VS Code", icon: faVscode },
            { name: "PhpStorm", icon: faPhpstorm },
            { name: "Slack", icon: faSlack },
        ],
    },
    {
        title: "Base de données",
        items: [
            { name: "SQL", icon: faTable },
            { name: "MySQL / PostgreSQL", icon: faDatabase },
            { name: "Doctrine", icon: faDoctrine },
        ],
    },
]
