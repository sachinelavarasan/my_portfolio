import { Home, Experience, Projects, GitHub, ApiPlayground, TechStack, Achievements, Blog, Contact } from "../components";

import { Layout } from "../components/Layout";
import { getPosts } from "../lib/blog";
import Theme from "../styles/theme";

export default function Portfolio() {
    const posts = getPosts();
    return (
        <Theme>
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
