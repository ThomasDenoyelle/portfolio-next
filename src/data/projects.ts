import type { Localized } from "@/i18n/config";

export type Project = {
    title: string;
    img: string;
    link: string;
    demo?: string;
    linkLabel?: Localized;
    links?: readonly ProjectLink[];
    video?: ProjectVideo;
    description: Localized;
    stack: readonly string[];
    details: ProjectDetails;
}

export type ProjectLink = {
    label: Localized;
    href: string;
}

export type ProjectVideo = {
    src: string;
    poster: string;
    label: Localized;
}

export type ProjectDetails = {
    summary: Localized;
    features: Localized<readonly string[]>;
    role?: Localized;
}

export const personalProjects: readonly Project[] = [
    {
        title: "KanjiMori",
        img: "/projects/kanjimori.webp",
        link: "https://github.com/ThomasDenoyelle/KanjiMori",
        demo: "https://kanjimori.freeboxos.fr/",
        description: {
            fr: "Application de révision des kanji japonais",
            en: "Web app to review Japanese kanji",
            ja: "日本語の漢字を復習するWebアプリ",
        },
        stack: ["Symfony 8", "API Platform", "Hono", "Kuromoji.js", "PostgreSQL", "Tailwind CSS", "DaisyUI", "PWA", "Docker"],
        details: {
            summary: {
                fr: "Site web de quiz pour réviser les kanji japonais, accompagné d’un microservice qui génère des fiches de vocabulaire à partir des kanji.",
                en: "Quiz website to review Japanese kanji, with a microservice that generates vocabulary cards from the kanji.",
                ja: "日本語の漢字を復習するためのクイズサイト。漢字から単語カードを生成するマイクロサービスも開発しました。",
            },
            features: {
                fr: [
                    "Quiz personnalisés et suivi de la progression",
                    "Dossiers de quiz partagés entre utilisateurs",
                    "API Hono qui génère des fiches de vocabulaire (lecture, traduction) avec Kuromoji.js et DeepL",
                    "Application installable (PWA)",
                ],
                en: [
                    "Custom quizzes and progress tracking",
                    "Quiz folders shared between users",
                    "Hono API that generates vocabulary cards (reading, translation) with Kuromoji.js and DeepL",
                    "Installable app (PWA)",
                ],
                ja: [
                    "オリジナルクイズと学習進捗の管理",
                    "ユーザー同士で共有できるクイズフォルダ",
                    "Kuromoji.jsとDeepLで単語カード（読み方・翻訳）を生成するHono製API",
                    "インストール可能なアプリ（PWA）",
                ],
            },
        },
    },
    {
        title: "KanjiMori Mobile",
        img: "/projects/kanjimori_mobile.webp",
        link: "https://github.com/ThomasDenoyelle/kanjimori_mobile",
        description: {
            fr: "Application mobile de révision des kanji japonais",
            en: "Mobile app to review Japanese kanji",
            ja: "日本語の漢字を復習するモバイルアプリ",
        },
        stack: ["Flutter", "Dart"],
        details: {
            summary: {
                fr: "Version mobile de KanjiMori, développée avec Flutter, pour réviser les kanji depuis son téléphone.",
                en: "Mobile version of KanjiMori, built with Flutter, to review kanji from your phone.",
                ja: "KanjiMoriのモバイル版。Flutterで開発し、スマートフォンから漢字を復習できます。",
            },
            features: { fr: [], en: [], ja: [] },
        },
    },
    {
        title: "Portfolio",
        img: "/projects/portfolio-screen.webp",
        link: "https://github.com/ThomasDenoyelle/portfolio-next",
        description: {
            fr: "Site portfolio me présentant moi, mon parcours, mes réalisations et mes outils",
            en: "Portfolio website presenting me, my background, my projects and my tools",
            ja: "自己紹介、経歴、制作物、使用ツールを紹介するポートフォリオサイト",
        },
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "DaisyUI"],
        details: {
            summary: {
                fr: "Le site que vous consultez : une vitrine de mon parcours, de mes projets et de mes compétences.",
                en: "The site you are reading: a showcase of my background, my projects and my skills.",
                ja: "今ご覧いただいているサイトです。経歴、制作物、スキルを紹介しています。",
            },
            features: {
                fr: [
                    "Données typées en TypeScript, rendues avec des composants réutilisables",
                    "Accessible au clavier et aux lecteurs d’écran",
                    "Disponible en français, en anglais et en japonais",
                    "Images optimisées en WebP",
                    "Intégration continue avec GitHub Actions et déploiement sur Vercel",
                ],
                en: [
                    "Data typed with TypeScript, rendered with reusable components",
                    "Accessible with a keyboard and screen readers",
                    "Available in French, English and Japanese",
                    "Images optimized as WebP",
                    "Continuous integration with GitHub Actions and deployment on Vercel",
                ],
                ja: [
                    "TypeScriptで型付けしたデータを、再利用できるコンポーネントで表示",
                    "キーボードやスクリーンリーダーでも利用可能",
                    "フランス語・英語・日本語に対応",
                    "WebP形式で最適化した画像",
                    "GitHub Actionsによる継続的インテグレーションとVercelへのデプロイ",
                ],
            },
        },
    },
    {
        title: "FoodSaver",
        img: "/projects/foodSaver.webp",
        link: "https://github.com/ThomasDenoyelle/symfony-food",
        description: {
            fr: "Site web anti-gaspillage permettant de gérer son inventaire alimentaire et d’être alerté des aliments arrivant à expiration.",
            en: "Anti-waste website to manage your food inventory and get alerts about food close to its expiry date.",
            ja: "食品ロスを減らすためのWebサイト。家にある食品を管理し、期限が近づくとお知らせします。",
        },
        stack: ["Symfony", "Bootstrap"],
        details: {
            summary: {
                fr: "Site web anti-gaspillage pour gérer son inventaire alimentaire et consommer ses aliments avant qu’ils ne périment.",
                en: "Anti-waste website to manage your food inventory and eat your food before it expires.",
                ja: "食品ロスを減らすためのWebサイト。家にある食品を管理し、期限が切れる前に食べきれるようにします。",
            },
            features: {
                fr: [
                    "Inventaire du frigo avec quantités et dates de péremption",
                    "Alertes sur les aliments périmés et ceux à consommer sous 3 jours",
                ],
                en: [
                    "Fridge inventory with quantities and expiry dates",
                    "Alerts for expired food and food to eat within 3 days",
                ],
                ja: [
                    "数量と消費期限つきの冷蔵庫の在庫管理",
                    "期限切れの食品と、3日以内に食べるべき食品のお知らせ",
                ],
            },
        },
    },
]

export const universityProjects: readonly Project[] = [
    {
        title: "Goofy Hunt",
        img: "/projects/goofy_hunt.webp",
        link: "https://github.com/ThomasDenoyelle/Goofy-Hunt-Back",
        linkLabel: { fr: "Code du back (Symfony)", en: "Back-end code (Symfony)", ja: "バックエンドのコード（Symfony）" },
        links: [
            { label: { fr: "Code du front (React)", en: "Front-end code (React)", ja: "フロントエンドのコード（React）" }, href: "https://github.com/ThomasDenoyelle/Goofy-Hunt-Front" },
        ],
        video: {
            src: "/projects/goofy_hunt_demo.mp4",
            poster: "/projects/goofy_hunt_demo_poster.webp",
            label: {
                fr: "Démo de Goofy Hunt : inscription, création d’une chasse et de ses énigmes, puis partie en équipe sur la version mobile",
                en: "Goofy Hunt demo: sign-up, creating a hunt and its riddles, then playing as a team on the mobile version",
                ja: "Goofy Huntのデモ：会員登録、宝探しと謎の作成、スマートフォン版でのチームプレイ",
            },
        },
        description: {
            fr: "Application web de gestion de chasses au trésor, avec une partie conception et une partie jeu",
            en: "Web app to manage treasure hunts, with a design side and a game side",
            ja: "宝探しゲームを作成・プレイできるWebアプリ",
        },
        stack: ["Symfony", "API Platform", "PHP", "React", "TypeScript", "JWT", "Docker"],
        details: {
            summary: {
                fr: "Application web de gestion de chasses au trésor : une partie conception en Symfony (PHP) et une partie jeu en React (TypeScript), développée et déployée en équipe.",
                en: "Web app to manage treasure hunts: a design side in Symfony (PHP) and a game side in React (TypeScript), built and deployed as a team.",
                ja: "宝探しゲームを管理するWebアプリ。作成画面はSymfony（PHP）、プレイ画面はReact（TypeScript）で、チームで開発・公開しました。",
            },
            features: {
                fr: [
                    "Initialisation du dépôt back et de l’environnement Docker",
                    "API Symfony : authentification JWT et configuration CORS",
                    "Vérification des adresses e-mail et contrôle des comptes non vérifiés",
                    "Recherche d’utilisateurs, gestion des avatars, avis et énigmes",
                    "React : contexte d’authentification avec le token JWT",
                    "React : page d’accueil, profils, modales d’avis, jeu en équipe et résultats d’un groupe",
                    "Configuration de production",
                ],
                en: [
                    "Set up the back-end repository and the Docker environment",
                    "Symfony API: JWT authentication and CORS configuration",
                    "Email address verification and checks on unverified accounts",
                    "User search, avatar management, reviews and riddles",
                    "React: authentication context with the JWT token",
                    "React: home page, profiles, review modals, team game and group results",
                    "Production configuration",
                ],
                ja: [
                    "バックエンドのリポジトリとDocker環境の構築",
                    "Symfony API：JWT認証とCORSの設定",
                    "メールアドレスの確認と未確認アカウントの制限",
                    "ユーザー検索、アバター管理、レビュー、謎解き",
                    "React：JWTトークンを使った認証コンテキスト",
                    "React：トップページ、プロフィール、レビューのモーダル、チーム対戦、グループの結果",
                    "本番環境の設定",
                ],
            },
            role: {
                fr: "Projet d’équipe à 5 personnes (2026)",
                en: "Team project of 5 people (2026)",
                ja: "5人のチームプロジェクト（2026年）",
            },
        },
    },
    {
        title: "Colive",
        img: "/projects/colive.webp",
        link: "https://github.com/ThomasDenoyelle/Colive",
        description: {
            fr: "Site de colocation entre étudiant",
            en: "Flatsharing website for students",
            ja: "学生向けルームシェアサイト",
        },
        stack: ["Symfony", "MySQL", "Bootstrap"],
        details: {
            summary: {
                fr: "Site de colocation pour étudiants en alternance, réalisé en équipe et déployé sur une machine virtuelle.",
                en: "Flatsharing website for work-study students, built as a team and deployed on a virtual machine.",
                ja: "企業と大学を行き来する学生（アルテルナンス）向けのルームシェアサイト。チームで開発し、仮想マシンに公開しました。",
            },
            features: {
                fr: [
                    "Messagerie entre colocataires",
                    "Système d’avis",
                    "Déploiement sur VM",
                ],
                en: [
                    "Messaging between flatmates",
                    "Review system",
                    "Deployment on a VM",
                ],
                ja: [
                    "ルームメイト同士のメッセージ機能",
                    "レビュー機能",
                    "仮想マシンへのデプロイ",
                ],
            },
            role: {
                fr: "Projet d’équipe à 5 personnes",
                en: "Team project of 5 people",
                ja: "5人のチームプロジェクト",
            },
        },
    },
    {
        title: "Steam Game Crud",
        img: "/projects/game_crud.webp",
        link: "https://github.com/ThomasDenoyelle/crud_game",
        description: {
            fr: "Site consultation de jeux vidéo avec un CRUD",
            en: "Video game catalog website with a CRUD",
            ja: "CRUD機能つきのゲーム紹介サイト",
        },
        stack: ["PHP"],
        details: {
            summary: {
                fr: "Site de consultation de jeux vidéo avec un CRUD complet en PHP.",
                en: "Video game catalog website with a full CRUD in PHP.",
                ja: "PHPで一通りのCRUD機能を実装したゲーム紹介サイト。",
            },
            features: { fr: [], en: [], ja: [] },
        },
    },
]
