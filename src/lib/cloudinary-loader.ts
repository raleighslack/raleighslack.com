import type { ImageLoaderProps } from "next/image";

/** Asks Cloudinary for a resized, compressed copy in the best format the browser supports (AVIF, then WebP). */
export default function cloudinaryLoader({ src, width }: Pick<ImageLoaderProps, "src" | "width">) {
  const upload = "/image/upload/";
  if (!src.startsWith("https://res.cloudinary.com/") || !src.includes(upload)) return src;
  return src.replace(upload, `${upload}f_auto,q_auto:eco,c_limit,w_${width}/`);
}
