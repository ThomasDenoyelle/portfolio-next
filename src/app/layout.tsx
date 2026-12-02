import type { Metadata, Viewport } from "next";
import "./globals.css";
import { config } from "@fortawesome/fontawesome-svg-core"
import "@fortawesome/fontawesome-svg-core/styles.css"
config.autoAddCss = false

import { Nunito, Poppins } from 'next/font/google'
import React from "react";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito"
})

const poppins = Poppins({
  weight: ["600", "700", "900"],
  style: "normal",
  subsets: ["latin"],
  variable: "--font-poppins"
})

const siteUrl = "https://thomasdenoyelle.dev"
const description = "Portfolio de Thomas Denoyelle, étudiant en BUT Informatique à l'IUT de Reims. Découvrez mes projets, compétences et expériences dans le développement web."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Thomas Denoyelle - Développeur web | Portfolio",
  description,
  authors: [{ name: "Thomas Denoyelle", url: siteUrl }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: "fr_FR",
    url: "/",
    siteName: "Thomas Denoyelle",
    title: "Thomas Denoyelle - Développeur web",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Thomas Denoyelle - Développeur web",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0e131f" },
    { media: "(prefers-color-scheme: light)", color: "#eef1f6" },
  ],
  colorScheme: "light dark",
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="portfolio"||t==="portfolio-light")document.documentElement.dataset.theme=t}catch(e){}`

export default function RootLayout({
    children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html
          lang="fr"
          suppressHydrationWarning
          className={`${nunito.variable} ${poppins.variable} h-full antialiased scroll-smooth`}
      >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`font-nunito font-semibold min-h-full flex flex-col`}>
      {children}
      </body>
      </html>
  );
}
