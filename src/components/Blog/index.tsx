import { Post } from "../../types";
import { Node, NodeBar, Section, SectionTitle } from "../../styles/GlobalComponents";
import { PostList } from "./PostList";

// Every post, newest first. Left out completely until the first post is published.
export const Blog = ({ posts }: { posts: Post[] }) => {
  if (!posts.length) return null;
  return (
    <Section id="blog">
      <Node data-node data-port="0.35" $width="80%" $left="4%">
        <NodeBar>GET /blog</NodeBar>
        <SectionTitle>Blog</SectionTitle>
        <PostList posts={posts} />
      </Node>
    </Section>
  );
};
