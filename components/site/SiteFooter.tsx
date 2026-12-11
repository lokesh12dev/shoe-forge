import Link from "next/link";
import { SITE } from "@/lib/site";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="stock bg-night text-sheet relative z-10">
      <div className="mx-auto grid max-w-[92rem] gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:px-10">
        <div className="space-y-4">
          <Logo />
          <p className="text-on-night-2 max-w-sm text-sm">
            A sneaker you design part by part, in real-time 3D. Built by{" "}
            <a
              className="hover:text-volt font-semibold underline underline-offset-4"
              href={SITE.author.portfolio}
              target="_blank"
              rel="noopener noreferrer"
            >
              {SITE.author.name}
            </a>
            .
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm font-semibold">
          <Link className="hover:text-volt w-fit" href="/shoes">
            Shoes
          </Link>
          <Link className="hover:text-volt w-fit" href="/gallery">
            My designs
          </Link>
          <a
            className="hover:text-volt w-fit"
            href={SITE.repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            Source on GitHub
          </a>
          <a
            className="hover:text-volt w-fit"
            href={SITE.author.portfolio}
            target="_blank"
            rel="noopener noreferrer"
          >
            Portfolio
          </a>
        </nav>
        <p className="spec text-on-night-2 max-w-xs leading-relaxed">
          Project by {SITE.author.name}. Textures: ambientCG, CC0 1.0. 3D models: Sketchfab
          creators, credited on the shoes page. Fonts: Archivo and Martian Mono, OFL. A fan project,
          not affiliated with any shoe brand.
        </p>
      </div>
    </footer>
  );
}
