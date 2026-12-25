import fs from "node:fs";
import path from "node:path";
import type { MDXContent } from "mdx/types";
import type { StaticImageData } from "next/image";

const root = process.cwd();

type Module<T> = { default: MDXContent; frontmatter: T };

export type Post = {
  slug: string;
  title: string;
  date: string;
  description?: string;
  /** Drafts show up in `npm run dev` but are left out of the published site. */
  draft?: boolean;
  Content: MDXContent;
};

export type Project = {
  slug: string;
  title: string;
  order: number;
  link: string;
  image: StaticImageData;
  alt: string;
  Content: MDXContent;
};

export type Download = { name: string; href: string; size: string };

function slugs(folder: string) {
  return fs
    .readdirSync(path.join(root, "src/content", folder))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.slice(0, -".mdx".length));
}

export async function getPosts(): Promise<Post[]> {
  const posts = await Promise.all(
    slugs("posts").map(async (slug) => {
      const { default: Content, frontmatter }: Module<Omit<Post, "slug" | "Content">> =
        await import(`@/content/posts/${slug}.mdx`);
      return { ...frontmatter, slug, Content };
    }),
  );
  return posts
    .filter((post) => !post.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string) {
  return (await getPosts()).find((post) => post.slug === slug);
}

export async function getProjects(): Promise<Project[]> {
  const projects = await Promise.all(
    slugs("projects").map(async (slug) => {
      const { default: Content, frontmatter }: Module<
        Omit<Project, "slug" | "Content" | "image"> & { image: string }
      > = await import(`@/content/projects/${slug}.mdx`);
      const { default: image }: { default: StaticImageData } = await import(
        `@/images/${frontmatter.image}`
      );
      return { ...frontmatter, slug, image, Content };
    }),
  );
  return projects.sort((a, b) => a.order - b.order);
}

function formatSize(bytes: number) {
  if (bytes < 1000) return `${bytes} B`;
  if (bytes < 1_000_000) return `${Math.round(bytes / 1000)} KB`;
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}

/** Every file in public/files/<slug> becomes a download on that post. */
export function getDownloads(slug: string): Download[] {
  const folder = path.join(root, "public/files", slug);
  if (!fs.existsSync(folder)) return [];
  return fs
    .readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.startsWith("."))
    .map(({ name }) => ({
      name,
      href: `/files/${slug}/${encodeURIComponent(name)}`,
      size: formatSize(fs.statSync(path.join(folder, name)).size),
    }));
}

/** The menu links to the résumé once public/resume.pdf exists. */
export function hasResume() {
  return fs.existsSync(path.join(root, "public/resume.pdf"));
}
