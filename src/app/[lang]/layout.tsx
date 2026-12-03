import type { Metadata, Viewport } from "next";
import "../globals.css";
import { config } from "@fortawesome/fontawesome-svg-core"
import "@fortawesome/fontawesome-svg-core/styles.css"
config.autoAddCss = false

import { Nunito, Poppins } from 'next/font/google'
import localFont from "next/font/local";
import React, { type CSSProperties } from "react";
import { localizedPath, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get_dictionary";
import { getLocale, type LangParams } from "@/i18n/params";
import { alternatesFor, openGraphLocales } from "@/i18n/metadata";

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

const notoSansJp = localFont({
  src: "../../fonts/noto-sans-jp-subset.woff2",
  weight: "400 900",
  variable: "--font-jp",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
})

const japaneseFonts = {
  "--font-nunito": `${nunito.style.fontFamily}, var(--font-jp), sans-serif`,
  "--font-poppins": `${poppins.style.fontFamily}, var(--font-jp), sans-serif`,
} as CSSProperties

const siteUrl = "https://thomasdenoyelle.dev"

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const locale = await getLocale(params)
  const { meta } = getDictionary(locale)

  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    authors: [{ name: "Thomas Denoyelle", url: siteUrl }],
    alternates: alternatesFor(locale, "/"),
    openGraph: {
      type: "profile",
      ...openGraphLocales(locale),
      url: localizedPath(locale, "/"),
      siteName: "Thomas Denoyelle",
      title: meta.ogTitle,
      description: meta.description,
    },
    twitter: {
      card: "summary_large_image",
      title: meta.ogTitle,
      description: meta.description,
    },
  }
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0e131f" },
    { media: "(prefers-color-scheme: light)", color: "#eef1f6" },
  ],
  colorScheme: "light dark",
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="portfolio"||t==="portfolio-light")document.documentElement.dataset.theme=t}catch(e){}`

export default async function RootLayout({
    children,
    params,
}: Readonly<{
  children: React.ReactNode;
  params: LangParams;
}>) {
  const locale = await getLocale(params)
  const isJapanese = locale === "ja"

  return (
      <html
          lang={locale}
          suppressHydrationWarning
          className={`${nunito.variable} ${poppins.variable} ${isJapanese ? notoSansJp.variable : ""} h-full antialiased scroll-smooth`}
          style={isJapanese ? japaneseFonts : undefined}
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
