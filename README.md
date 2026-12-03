# Portfolio – Thomas Denoyelle

[![CI](https://github.com/ThomasDenoyelle/portfolio-next/actions/workflows/ci.yml/badge.svg)](https://github.com/ThomasDenoyelle/portfolio-next/actions/workflows/ci.yml)

Portfolio personnel de Thomas Denoyelle, étudiant en 3ᵉ année de BUT Informatique à l'IUT de Reims.
Il présente mon parcours, mes projets et ma stack technique, et permet de télécharger mon CV.

**Site en ligne : [thomasdenoyelle.dev](https://thomasdenoyelle.dev)**

![Aperçu du portfolio](public/projects/portfolio-screen.webp)

## Stack

| Domaine | Outils |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Langage | TypeScript (mode strict) |
| Style | Tailwind CSS v4, DaisyUI 5 |
| Icônes | FontAwesome, logos Simple Icons / Devicon intégrés en `IconDefinition` |
| Qualité | ESLint (`eslint-config-next`), CI GitHub Actions |
| Déploiement | Vercel |
| Dev local | Docker / Docker Compose |

## Fonctionnalités

- Page d’accueil (présentation, parcours, projets, stack technique, passions, contact) et CV interactif sur `/cv`.
- Site en trois langues : français sur `/` et `/cv`, anglais sur `/en` et `/en/cv`, japonais sur `/ja` et `/ja/cv`, avec un menu déroulant de langue qui garde la page courante. La police Noto Sans JP n’est utilisée (donc téléchargée) que sur `/ja`.
- Cartes projets : description et badges de stack au survol sur ordinateur, à l'appui sur mobile, au focus au clavier.
- Stack technique avec deux niveaux : maîtrisé / en apprentissage.
- Métadonnées SEO, image Open Graph générée, `sitemap.xml` et `robots.txt`.
- Adresse e-mail absente du HTML (assemblée au clic) avec bouton « copier ».

## Architecture

```
src/
├── app/
│   ├── [lang]/           # Toutes les pages, une fois par langue : layout, accueil, cv, 404, OG image
│   ├── sitemap.ts        # Sitemap avec les liens hreflang entre langues
│   └── robots.ts
├── components/
│   ├── career/           # Parcours (timeline)
│   ├── contact/          # Section contact et boutons e-mail
│   ├── footer/
│   ├── header/           # Navigation (texte sur desktop, icônes sur mobile)
│   ├── hero/             # Présentation et lien vers le CV
│   ├── projects/         # Grille et cartes projets
│   ├── stack/            # Stack technique et icônes de marque
│   └── ui/               # Composants partagés (SectionTitle)
├── data/                 # Données typées (projets, parcours, stack, passions, CV), textes en FR et EN
├── i18n/                 # Langues, dictionnaires de l’interface, métadonnées hreflang
└── proxy.ts              # Réécrit /cv vers /fr/cv : le français garde des URL sans préfixe
public/
├── profil/               # Photo, logo, CV
└── projects/             # Captures d'écran (WebP)
```

## Choix techniques

- **Données séparées de l'affichage** : les projets et la stack sont décrits dans `src/data/` avec des types TypeScript, puis rendus avec `.map()`. Ajouter un projet ne demande pas de toucher au JSX, et un champ oublié est signalé à la compilation.
- **Traduction sans librairie** : les textes de l’interface sont dans `src/i18n/dictionaries/`, ceux des données dans `src/data/` sous la forme `{ fr, en, ja }`. Les types (`Dictionary`, `Localized`) font échouer le build si une traduction manque. Les pages sont générées statiquement pour chaque langue (`generateStaticParams`).
- **Server Components par défaut** : seuls les composants qui ont besoin d'état ou du navigateur (animations à l'apparition, bascule des cartes projets, copie de l'e-mail) sont des Client Components.
- **Images optimisées** : sources en WebP redimensionnées à la taille réellement affichée (×2 pour les écrans haute densité), servies par `next/image`.
- **Accessibilité** : navigation complète au clavier, `aria-expanded` sur les cartes projets, textes réservés aux lecteurs d'écran, animations désactivées avec `prefers-reduced-motion`.

## Lancer le projet

Avec Node.js 22 :

```bash
npm ci
npm run dev
```

Avec Docker :

```bash
docker compose up --build
```

Le site est alors disponible sur [http://localhost:3000](http://localhost:3000).

## Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Sert le build de production |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Vérification des types |

## Intégration continue

À chaque push sur `main` et à chaque pull request, GitHub Actions vérifie les types, lance ESLint puis le build de production (`.github/workflows/ci.yml`).

## Contact

- GitHub : [ThomasDenoyelle](https://github.com/ThomasDenoyelle)
- LinkedIn : [Thomas Denoyelle](https://www.linkedin.com/in/thomas-denoyelle-2198a42b9/)
