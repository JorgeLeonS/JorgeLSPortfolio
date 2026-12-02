import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell pt-12 sm:pt-20">
      <p className="text-sm text-dim">Error 404</p>
      <h1 className="type-on mt-3 font-display text-display text-phosphor">Level not found</h1>
      <p className="mt-6 max-w-[50ch] text-md">
        This page doesn’t exist, or it moved when the site was rebuilt.
      </p>
      <Link href="/" className="prompt mt-8">
        <kbd aria-hidden>◂</kbd>
        Back to projects
      </Link>
    </div>
  );
}
