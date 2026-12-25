import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pt-10 pb-14">
      <h1 className="mb-3 text-[1.75rem] font-bold">Page not found</h1>
      <p>
        This page may have moved. Try the <Link href="/">home page</Link> or the{" "}
        <Link href="/blog">blog</Link>.
      </p>
    </div>
  );
}
