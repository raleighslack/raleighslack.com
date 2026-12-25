import type { MDXComponents } from "mdx/types";

// Required by @next/mdx. Article styles live in globals.css under .article.
export function useMDXComponents(): MDXComponents {
  return {};
}
