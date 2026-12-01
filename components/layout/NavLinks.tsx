"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

const ITEMS = [
  { href: "/", label: "Projects", match: (p: string) => p === "/" || p.startsWith("/projects") },
  { href: "/me", label: "Me", match: (p: string) => p.startsWith("/me") },
] as const;

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main">
      <ul className="flex items-center gap-0.5 text-sm whitespace-nowrap sm:gap-3 sm:text-base">
        {ITEMS.map((item) => {
          const active = item.match(pathname);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative block px-2 py-2 transition-colors duration-(--dur-1) ease-snap sm:px-3 ${
                  active ? "text-phosphor" : "text-dim hover:text-phosphor"
                }`}
              >
                <span
                  aria-hidden
                  className={`mr-1 text-signal ${active ? "inline" : "hidden sm:invisible sm:inline"}`}
                >
                  ▸
                </span>
                {item.label}
              </Link>
            </li>
          );
        })}
        <li>
          <a
            href={site.cv}
            download
            className="block px-2 py-2 text-dim transition-colors duration-(--dur-1) ease-snap hover:text-phosphor sm:px-3"
          >
            CV <span aria-hidden>↓</span>
            <span className="sr-only"> (PDF)</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
