import { Metadata } from "next";

import { PostBox } from "../../components/Blog/elements";
import { PostList } from "../../components/Blog/PostList";
import { Divider, Intro, Main, PageTitle } from "../../components/Notes/elements";
import { getPosts } from "../../lib/blog";

const description = "Posts by Elavarasan Murugesan on building APIs, web, mobile and desktop apps.";

export const generateMetadata = (): Metadata => ({
  title: "Blog",
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title: "Blog", description, url: "/blog", type: "website", images: ["/og-image.png"] },
  // Nothing to index until the first post is out
  ...(!getPosts().length && { robots: { index: false } }),
});

export default function BlogPage() {
  const posts = getPosts();
  return (
    <Main>
      <Divider aria-hidden="true" />
      <PageTitle>Blog</PageTitle>
      <Intro>{posts.length ? "Notes on building APIs, web, mobile and desktop apps." : "No posts yet."}</Intro>
      {posts.length > 0 && (
        <PostBox>
          <PostList posts={posts} />
        </PostBox>
      )}
    </Main>
  );
}
