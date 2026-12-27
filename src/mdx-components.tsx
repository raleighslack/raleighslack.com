import type { MDXComponents } from "mdx/types";
import cloudinaryLoader from "@/lib/cloudinary-loader";

// Required by @next/mdx. Article styles live in globals.css under .article.
const components: MDXComponents = {
  // Markdown images don't say how big they are, which next/image needs, so use a plain <img>.
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={cloudinaryLoader({ src, width: 1424 })}
      srcSet={
        src?.startsWith("https://res.cloudinary.com/")
          ? [712, 1080, 1424].map((width) => `${cloudinaryLoader({ src, width })} ${width}w`).join(", ")
          : undefined
      }
      sizes="(min-width: 47rem) 712px, calc(100vw - 2.5rem)"
      alt={alt ?? ""}
      loading="lazy"
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
