import type { Metadata } from "next";
import { PostList } from "@/components/post-list";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles by Raleigh Slack, with files to download.",
};

export default async function Blog() {
  const posts = await getPosts();

  return (
    <div className="pt-10 pb-14">
      <h1 className="mb-5 text-[1.75rem] font-bold">Blog</h1>
      {posts.length > 0 ? <PostList posts={posts} /> : <p>The first post is on its way.</p>}
    </div>
  );
}
