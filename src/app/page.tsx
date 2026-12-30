import Image from "next/image";
import { PostList } from "@/components/post-list";
import { getPosts, getProjects } from "@/lib/content";
import { siteUrl } from "@/lib/site";

// Tells search engines who the site is about and which profiles belong to the same person.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: "Raleigh Slack", url: siteUrl },
    {
      "@type": "Person",
      name: "Raleigh Slack",
      url: siteUrl,
      description: "Computer Engineering Student @ OSU",
      affiliation: { "@type": "CollegeOrUniversity", name: "The Ohio State University" },
      sameAs: ["https://github.com/raleighslack", "https://www.linkedin.com/in/raleighslack/"],
    },
  ],
};

export default async function Home() {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <h1 className="pt-2 pb-9 text-[1.0625rem] leading-relaxed tracking-normal sm:pb-12">
        Computer Engineering Student @ OSU
      </h1>

      <section id="projects" className="scroll-mt-4 pb-14">
        <h2 className="mb-5 text-[1.75rem] font-bold">Projects</h2>
        <div className="space-y-12">
          {projects.map(({ slug, title, link, image, width, height, alt, Content }, index) => (
            <article key={slug}>
              <Image
                src={image}
                width={width}
                height={height}
                alt={alt}
                sizes="(min-width: 47rem) 712px, calc(100vw - 2.5rem)"
                preload={index === 0}
                fetchPriority={index === 0 ? "high" : undefined}
                className="h-auto w-full rounded-md"
              />
              <h3 className="mt-4 mb-2.5 text-[1.375rem] font-bold">
                <a href={link}>{title}</a>
              </h3>
              <Content />
            </article>
          ))}
        </div>
      </section>

      {posts.length > 0 && (
        <section className="pb-14">
          <h2 className="mb-5 text-[1.75rem] font-bold">Blog</h2>
          <PostList posts={posts.slice(0, 5)} />
        </section>
      )}
    </>
  );
}
