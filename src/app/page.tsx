import { Home, Experience, Projects, GitHub, ApiPlayground, TechStack, Achievements, Blog, Contact } from "../components";

import { Layout } from "../components/Layout";
import type { Metadata } from "next";

import { JsonLd } from "../components/JsonLd";
import { getPosts } from "../lib/blog";
import { profile } from "../constants/constants";
import { person, SITE_URL } from "../lib/site";
import Theme from "../styles/theme";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines whose site this is
const about = {
    "@graph": [
        { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: profile.name, inLanguage: "en" },
        {
            "@type": "ProfilePage",
            "@id": `${SITE_URL}/#page`,
            url: SITE_URL,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntity: person,
        },
    ],
};

export default function Portfolio() {
    const posts = getPosts();
    return (
        <Theme>
            <JsonLd data={about} />
            <Layout hasBlog={posts.length > 0}>
                <Home />
                <Experience />
                <Projects />
                <GitHub />
                <ApiPlayground />
                <TechStack />
                <Achievements />
                <Blog posts={posts} />
                <Contact />
            </Layout>
        </Theme>
    );
}
