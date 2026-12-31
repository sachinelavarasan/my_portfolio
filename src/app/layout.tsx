import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

// Only Bootstrap's base styles; none of its components are used
import "bootstrap/dist/css/bootstrap-reboot.css";

import { Analytics } from "../components/Analytics";
import StyledComponentsRegistry from '../lib/registry'
import { GOOGLE_SITE_VERIFICATION, SITE_URL } from "../lib/site";
import { palettes } from "../styles/colors";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

// Runs before first paint: use the saved theme, else the system setting (avoids a flash of the wrong theme).
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`


export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: "Elavarasan Murugesan | Senior Full Stack Developer",
        template: "%s | Elavarasan Murugesan",
    },
    description:
        "Elavarasan Murugesan is a Senior Full Stack Developer building APIs and web, mobile and desktop apps with Node.js, NestJS, TypeScript, React and React Native. Explore projects, skills, certifications, and experience.",
    verification: { google: GOOGLE_SITE_VERIFICATION || undefined },
    keywords: [
        "Elavarasan Murugesan",
        "Elavarasan M",
        "Elavarasan",
        "Senior Full Stack Developer",
        "Full Stack Developer",
        "Angular Developer",
        "Nest js Developer",
        "React Developer",
        "TypeScript Developer",
        "Node.js Developer",
        "Frontend Developer",
        "Backend Developer",
        "Web Developer Portfolio",
        "Software Engineer Portfolio",
        "JavaScript Developer",
        "React Native Developer",
        "Electron Developer",
        "Docker Developer",
        "Developer Portfolio India",
    ],
    authors: [{ name: "Elavarasan Murugesan", url: SITE_URL }],
    creator: "Elavarasan Murugesan",
    publisher: "Elavarasan Murugesan",
    robots: {
        index: true,
        follow: true,
        // lets search results show large pictures and full-length snippets
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    icons: {
        icon: "/icon-192x192.png",
        shortcut: "/favicon.ico",
        apple: "/apple-touch-icon.png",
    },
    openGraph: {
        title: "Elavarasan Murugesan | Senior Full Stack Developer",
        description:
            "Explore the portfolio of Elavarasan Murugesan, a Senior Full Stack Developer skilled in Angular, React, TypeScript, Node.js, Nest.js, Docker, and modern web technologies.",
        url: SITE_URL,
        siteName: "Elavarasan Portfolio",
        locale: "en_US",
        type: "website",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "Elavarasan Murugesan – Senior Full Stack Developer. Building secure, scalable APIs and SaaS platforms",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Elavarasan Murugesan | Senior Full Stack Developer",
        description:
            "Senior Full Stack Developer building secure, scalable APIs and SaaS platforms with NestJS, Node.js, React, and React Native.",
        images: ["/og-image.png"],
    },

    category: "technology",
}

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: palettes.light["--page"] },
        { media: "(prefers-color-scheme: dark)", color: palettes.dark["--page"] },
    ],
}


export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html
            lang="en"
            data-scroll-behavior="smooth"
            className={`${sans.variable} ${mono.variable}`}
            suppressHydrationWarning
        >
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            {/* browser extensions (e.g. ColorZilla) add attributes to <body> before React loads */}
            <body suppressHydrationWarning>
                <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
                <Analytics />
            </body>
        </html>
    )
}