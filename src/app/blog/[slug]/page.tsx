import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PostBody, PostHeader, PostMeta } from "../../../components/Blog/elements";
import { Main, PageTitle } from "../../../components/Notes/elements";
import { JsonLd } from "../../../components/JsonLd";
import { formatDate, getPost, getPosts } from "../../../lib/blog";
import { person, SITE_URL } from "../../../lib/site";

type Props = { params: Promise<{ slug: string }> };

// Every post is built ahead of time; any other address is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const post = getPost((await params).slug);
  if (!post) return {};
  const { title, description, date, slug, tags } = post;
  return {
    title,
    description,
    keywords: tags,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title,
      description,
      url: `/blog/${slug}`,
      type: "article",
      publishedTime: date,
      tags,
      images: ["/og-image.png"],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
    ...(post.draft && { robots: { index: false } }),
  };
};

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <Main>
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          keywords: post.tags.join(", "),
          image: `${SITE_URL}/og-image.png`,
          url: `${SITE_URL}/blog/${post.slug}`,
          author: person,
        }}
      />
      <PostHeader>
        <Link href="/blog" className="back">All posts</Link>
        <PageTitle>{post.title}</PageTitle>
        <PostMeta>
          {post.draft && <b>Draft · </b>}
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read
          {post.tags.length > 0 && ` · ${post.tags.join(", ")}`}
        </PostMeta>
      </PostHeader>
      <PostBody dangerouslySetInnerHTML={{ __html: post.html }} />
    </Main>
  );
}
