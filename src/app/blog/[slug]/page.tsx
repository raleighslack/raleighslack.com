import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostDate } from "@/components/post-date";
import { getDownloads, getPost, getPosts } from "@/lib/content";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return { title: post?.title, description: post?.description };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const { title, date, Content } = post;
  const downloads = getDownloads(slug);

  return (
    <article className="pt-10 pb-14">
      <h1 className="mb-2 text-[clamp(1.75rem,1.4rem+1.8vw,2.375rem)] font-bold">{title}</h1>
      <PostDate date={date} />
      <div className="article mt-7">
        <Content />
      </div>
      {downloads.length > 0 && (
        <section className="mt-9">
          <h2 className="mb-3 text-[1.375rem] font-bold">Files</h2>
          <ul className="border-b border-line">
            {downloads.map(({ name, href, size }) => (
              <li key={name} className="border-t border-line">
                <a href={href} download className="flex justify-between gap-4 py-3.5 no-underline">
                  <span className="font-medium wrap-anywhere underline decoration-mask decoration-[1.5px]">
                    {name}
                  </span>
                  <span className="whitespace-nowrap text-muted">{size}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
