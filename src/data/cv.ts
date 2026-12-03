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

const githubLink: Localized = { fr: "Voir le code sur GitHub", en: "View the code on GitHub", ja: "GitHubでコードを見る" }

function projectToCvItem(id: string, project: Project, subtitle: Localized, description: Localized): CvItem {
    const links: CvLink[] = [{ label: githubLink, href: project.link }]
    if (project.demo) links.unshift({ label: { fr: "Voir le site", en: "Visit the site", ja: "サイトを見る" }, href: project.demo })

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
    headline: { fr: "Recherche stage développement", en: "Looking for a development internship", ja: "開発インターンシップ先を募集中" },
    availability: { fr: "14 à 16 semaines, janvier - avril 2027", en: "14 to 16 weeks, January - April 2027", ja: "14〜16週間、2027年1月〜4月" },
} satisfies { name: string; headline: Localized; availability: Localized }

export const cvContact: readonly CvLink[] = [
    { label: same("thom84.1206@gmail.com"), href: "mailto:thom84.1206@gmail.com" },
    { label: same("thomasdenoyelle.dev"), href: "https://thomasdenoyelle.dev" },
    { label: same("GitHub"), href: "https://github.com/ThomasDenoyelle" },
    { label: same("LinkedIn"), href: "https://www.linkedin.com/in/thomas-denoyelle-2198a42b9/" },
]

export const cvLocation: Localized = { fr: "Aisne (02)", en: "Aisne, France", ja: "フランス・エーヌ県" }

export const cvPresentation: Localized = {
    fr: "Étudiant en 3ᵉ année de BUT Informatique, développeur web (PHP/Symfony, JavaScript), je recherche un stage de 14 à 16 semaines de janvier à avril 2027. Passionné par la création d’applications, j’ai déjà réalisé un stage en Symfony et plusieurs projets personnels déployés en ligne.",
    en: "Third-year Computer Science student (BUT) and web developer (PHP/Symfony, JavaScript), I am looking for a 14 to 16-week internship from January to April 2027. Passionate about building applications, I have already completed a Symfony internship and deployed several personal projects online.",
    ja: "情報学（BUT）の3年生で、Web開発（PHP/Symfony、JavaScript）を学んでいます。2027年1月から4月までの14〜16週間のインターンシップ先を探しています。アプリケーション開発が大好きで、これまでにSymfonyでのインターンシップを経験し、個人プロジェクトもいくつか公開しています。",
}

export const cvRealisations: readonly CvItem[] = [
    projectToCvItem(
        "kanjimori",
        findProject("KanjiMori"),
        { fr: "Quiz pour apprendre le japonais", en: "Quizzes to learn Japanese", ja: "日本語学習用のクイズ" },
        {
            fr: "Site web de quiz pour réviser les kanji : quiz personnalisés, dossiers partagés, suivi de progression. Symfony, PostgreSQL, Tailwind CSS, Docker.",
            en: "Quiz website to review kanji: custom quizzes, shared folders, progress tracking. Symfony, PostgreSQL, Tailwind CSS, Docker.",
            ja: "漢字を復習するためのクイズサイト：オリジナルクイズ、共有フォルダ、学習進捗の管理。Symfony、PostgreSQL、Tailwind CSS、Docker。",
        },
    ),
    {
        id: "goofy-hunt",
        label: same("Goofy Hunt"),
        subtitle: { fr: "Projet d’équipe (5 pers.)", en: "Team project (5 people)", ja: "チームプロジェクト（5人）" },
        period: "2026",
        description: {
            fr: "Développement et déploiement d’une application web de gestion de chasses au trésor, avec une partie conception en Symfony (PHP) et une partie jeu en React (TypeScript).",
            en: "Development and deployment of a web app to manage treasure hunts, with a design side in Symfony (PHP) and a game side in React (TypeScript).",
            ja: "宝探しゲームを管理するWebアプリの開発と公開。作成画面はSymfony（PHP）、プレイ画面はReact（TypeScript）で開発。",
        },
        details: {
            summary: {
                fr: "Application web de gestion de chasses au trésor : une partie conception en Symfony (PHP) et une partie jeu en React (TypeScript), développée et déployée en équipe de 5.",
                en: "Web app to manage treasure hunts: a design side in Symfony (PHP) and a game side in React (TypeScript), built and deployed by a team of 5.",
                ja: "宝探しゲームを管理するWebアプリ。作成画面はSymfony（PHP）、プレイ画面はReact（TypeScript）で、5人のチームで開発・公開しました。",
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
                ja: [
                    "バックエンドのリポジトリとDocker環境の構築",
                    "Symfony：ナビゲーションバー、ユーザー検索、アバター管理",
                    "Symfony：JWT認証とCORSの設定",
                    "Symfony：レビューと謎解きのプロセッサ、プレイヤーグループのAPI操作",
                    "Symfony：メールアドレスの確認と未確認アカウントの制限",
                    "React：JWTトークンを使った認証コンテキスト",
                    "React：トップページ、プロフィール、レビューのモーダル、ログアウト",
                    "React：チーム対戦とグループの結果ページ",
                    "本番環境の設定",
                ],
            },
            tags: ["Symfony", "API Platform", "PHP", "React", "TypeScript", "JWT", "Docker"],
            links: [
                { label: { fr: "Code du back (Symfony)", en: "Back-end code (Symfony)", ja: "バックエンドのコード（Symfony）" }, href: "https://github.com/ThomasDenoyelle/Goofy-Hunt-Back" },
                { label: { fr: "Code du front (React)", en: "Front-end code (React)", ja: "フロントエンドのコード（React）" }, href: "https://github.com/ThomasDenoyelle/Goofy-Hunt-Front" },
            ],
        },
    },
    {
        id: "generateur-api",
        label: same("Générateur API"),
        subtitle: { fr: "Vocabulaire japonais", en: "Japanese vocabulary", ja: "日本語の語彙" },
        description: {
            fr: "API Hono : fiches de vocabulaire depuis des kanji (lecture, traduction). DeepL + dictionnaire auto-enrichi.",
            en: "Hono API: vocabulary cards from kanji (reading, translation). DeepL + self-enriching dictionary.",
            ja: "Hono製API：漢字から単語カード（読み方・翻訳）を生成。DeepLと自動で充実していく辞書を使用。",
        },
        details: {
            summary: {
                fr: "Microservice Hono, séparé de KanjiMori mais connecté à lui, qui génère des fiches de vocabulaire (lecture, traduction) à partir des kanji.",
                en: "Hono microservice, separate from KanjiMori but connected to it, that generates vocabulary cards (reading, translation) from kanji.",
                ja: "KanjiMoriとは別に動き、KanjiMoriと連携するHono製のマイクロサービス。漢字から単語カード（読み方・翻訳）を生成します。",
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
                ja: [
                    "漢字から単語カードを生成",
                    "DeepLによる翻訳",
                    "使うほど充実していく辞書",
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
            ja: "エレベーターに閉じ込められた人の救出を行う企業の業務用Webアプリケーションで、管理画面を開発しました。既存のアプリケーションは古く（PHP 5.2）、対応する設備の種類も増えていました。",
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
            ja: [
                "対応エリアの管理画面",
                "書類の種類の管理画面",
                "AJAXでスムーズに入力できる作業報告フォーム",
                "チームでのデイリースクラム",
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
            ja: "数学と情報科学（NSI）を専攻した、普通バカロレア。",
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
            ja: [
                "Web開発",
                "データベース：SQLとRDBMS",
                "数週間にわたるチームプロジェクト",
                "起業をテーマにしたプロジェクト",
                "アルゴリズムと最適化",
                "オブジェクト指向プログラミング",
                "コード品質の基礎",
            ],
        },
    }),
]

export const cvLanguages: readonly CvItem[] = [
    { id: "francais", label: { fr: "Français", en: "French", ja: "フランス語" }, subtitle: { fr: "Natif", en: "Native", ja: "ネイティブ" } },
    {
        id: "anglais",
        label: { fr: "Anglais", en: "English", ja: "英語" },
        subtitle: same("B2"),
        details: {
            summary: {
                fr: "Niveau travaillé en cours avec la plateforme Altissia.",
                en: "Level worked on in class with the Altissia platform.",
                ja: "授業でAltissiaというプラットフォームを使って学んだレベルです。",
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
                        ja: "Goofy Huntのプレイ画面をReactで、このポートフォリオをNext.jsで開発。",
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
                        ja: "すべてのWebプロジェクトの基本。Tailwind CSS、DaisyUI、Bootstrapと組み合わせて使用。",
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
                        ja: "Goofy HuntのReact部分、Générateur API、このポートフォリオでTypeScriptを使用。",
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
                        ja: "メインのフレームワーク。Olihostでのインターンシップと、ほとんどのプロジェクトで使用。",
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
                        ja: "KanjiMoriの単語カードを生成するHono製マイクロサービスと、Goofy HuntのSymfony API（JWT、CORS）。",
                    },
                    tags: ["Générateur API", "Goofy Hunt"],
                },
            },
        ],
    },
    {
        title: { fr: "Outils", en: "Tools", ja: "ツール" },
        items: [
            {
                id: "docker-git",
                label: same("Docker / Git"),
                details: {
                    summary: {
                        fr: "KanjiMori est conteneurisé avec Docker, et j’ai mis en place l’environnement Docker de Goofy Hunt. Tous mes projets sont versionnés avec Git.",
                        en: "KanjiMori is containerized with Docker, and I set up the Docker environment of Goofy Hunt. All my projects are versioned with Git.",
                        ja: "KanjiMoriはDockerでコンテナ化しており、Goofy HuntのDocker環境も構築しました。すべてのプロジェクトをGitで管理しています。",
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
                        ja: "大学の実習や演習のほとんどではGitLab、個人プロジェクトではGitHubを使用。",
                    },
                    links: [{ label: { fr: "Mon GitHub", en: "My GitHub", ja: "GitHubを見る" }, href: "https://github.com/ThomasDenoyelle" }],
                },
            },
            {
                id: "figma-canva",
                label: same("Figma / Canva"),
                details: {
                    summary: {
                        fr: "Figma pour la création d’un logo, Canva pour les maquettes de Goofy Hunt.",
                        en: "Figma to design a logo, Canva for the Goofy Hunt mockups.",
                        ja: "ロゴのデザインにFigma、Goofy Huntのモックアップ作成にCanvaを使用。",
                    },
                },
            },
        ],
    },
    {
        title: { fr: "BDD", en: "DB", ja: "DB" },
        items: [
            {
                id: "sql-mongodb",
                label: same("SQL / MongoDB"),
                details: {
                    summary: {
                        fr: "SQL dans tous mes projets Symfony, MongoDB découvert en TP.",
                        en: "SQL in all my Symfony projects, MongoDB discovered in lab work.",
                        ja: "すべてのSymfonyプロジェクトでSQLを使用。MongoDBは実習で学びました。",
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
                        ja: "KanjiMoriではPostgreSQL、ColiveではMySQLを使用。",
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
                        ja: "SymfonyプロジェクトではDoctrineを使用。PrismaはGénérateur APIで使ったほか、途中で技術構成を変えたプロジェクトの初期にNext.jsと組み合わせて使いました。",
                    },
                    tags: ["Générateur API"],
                },
            },
        ],
    },
    {
        title: { fr: "Autres", en: "Other", ja: "その他" },
        items: [
            {
                id: "dart-flutter",
                label: same("Dart / Flutter"),
                details: {
                    summary: {
                        fr: "KanjiMori Mobile, la version mobile de KanjiMori.",
                        en: "KanjiMori Mobile, the mobile version of KanjiMori.",
                        ja: "KanjiMoriのモバイル版、KanjiMori Mobile。",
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
                        ja: "Pythonは高校から授業で、C++はIUTの授業で学びました。",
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
                        ja: "チームプロジェクトとインターンシップで、デイリースクラムとともに実践。",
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
                        ja: "SQLをテーマにした授業のプロジェクトで使用。",
                    },
                },
            },
        ],
    },
]

const withFriends: Localized = { fr: "Je joue avec mes amis, pour le plaisir.", en: "I play with friends, just for fun.", ja: "友達と楽しむ程度にプレーしています。" }

export const cvInterests: readonly CvItem[] = [
    {
        id: "course",
        label: { fr: "Course à pied", en: "Running", ja: "ランニング" },
        details: {
            summary: {
                fr: "Je cours depuis février 2025 et je participe à des courses.",
                en: "I have been running since February 2025 and I take part in races.",
                ja: "2025年2月からランニングを始め、大会にも出場しています。",
            },
        },
    },
    {
        id: "tennis",
        label: { fr: "Tennis", en: "Tennis", ja: "テニス" },
        details: { summary: withFriends },
    },
    {
        id: "ping-pong",
        label: { fr: "Ping-pong", en: "Table tennis", ja: "卓球" },
        details: { summary: withFriends },
    },
    {
        id: "randonnee",
        label: { fr: "Randonnée", en: "Hiking", ja: "ハイキング" },
        details: {
            summary: {
                fr: "Je randonne avec mes amis. J’ai déjà relié Reims à Châlons-en-Champagne à pied deux fois, soit 54 km.",
                en: "I go hiking with friends. I have walked from Reims to Châlons-en-Champagne twice, a 54 km trip.",
                ja: "友達とハイキングをしています。ランスからシャロン＝アン＝シャンパーニュまでの54kmを、これまでに2回歩きました。",
            },
        },
    },
]
