import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header className="shell flex items-center justify-between gap-3 pt-5 pb-4 sm:gap-6 sm:pt-7">
      <Link href="/" className="group -m-2 block p-2" aria-label={`${site.name}, home`}>
        {/* The glowing "JORGE LS" logo: the original artwork with a CSS glow and a one-time power-on. */}
        <Image
          src="/media/logo.png"
          alt=""
          width={800}
          height={150}
          preload
          fetchPriority="high"
          sizes="(min-width: 40rem) 232px, 140px"
          className="logo-glow h-auto w-[140px] sm:w-[232px]"
        />
      </Link>
      <NavLinks />
    </header>
  );
}
