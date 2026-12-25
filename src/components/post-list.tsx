import Link from "next/link";
import { PostDate } from "@/components/post-date";
import type { Post } from "@/lib/content";

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul>
      {posts.map((post) => (
        <li
          key={post.slug}
          className="border-t border-line py-3 sm:grid sm:grid-cols-[1fr_auto] sm:gap-6"
        >
          <Link href={`/blog/${post.slug}`} className="font-medium">
            {post.title}
          </Link>
          <PostDate date={post.date} />
        </li>
      ))}
    </ul>
  );
}
