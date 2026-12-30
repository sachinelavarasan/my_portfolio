import { Home, Experience, Projects, GitHub, ApiPlayground, TechStack, Achievements, Blog, Contact } from "../components";

import { Layout } from "../components/Layout";
import type { Metadata } from "next";

import { JsonLd } from "../components/JsonLd";
import { getPosts } from "../lib/blog";
import { person } from "../lib/site";
import Theme from "../styles/theme";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Portfolio() {
    const posts = getPosts();
    return (
        <Theme>
            <JsonLd data={{ "@type": "ProfilePage", mainEntity: person }} />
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
