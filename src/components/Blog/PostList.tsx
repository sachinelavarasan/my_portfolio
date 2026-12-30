import { formatDate } from "../../lib/blog";
import { Post } from "../../types";
import { PostLink, PostMeta, PostRows } from "./elements";

export const PostList = ({ posts }: { posts: Post[] }) => (
  <PostRows>
    {posts.map((post) => (
      <li key={post.slug}>
        <PostLink href={`/blog/${post.slug}`}>
          <strong>{post.title}</strong>
          <span className="description">{post.description}</span>
          <PostMeta>
            {post.draft && <b>Draft · </b>}
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read
          </PostMeta>
        </PostLink>
      </li>
    ))}
  </PostRows>
);
