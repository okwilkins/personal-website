"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const sections = [
  { id: "experience", href: "/experience/", label: "Experience" },
  { id: "projects", href: "/projects/", label: "Projects" },
  { id: "services", href: "/services/", label: "Services" },
] as const;

export function HomeLink() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <Link
      href="/"
      aria-label="Oli Wilkins — home"
      aria-current={isHome ? "page" : undefined}
      className={`relative order-1 -mx-2 inline-flex min-h-[44px] min-w-[44px] items-center px-2 ${isHome ? "after:pointer-events-none after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:bg-primary" : ""}`}
    >
      <span
        aria-hidden="true"
        className="font-mono text-lg font-semibold tracking-[-0.06em] text-foreground"
      >
        ow<span className="text-primary">_</span>
      </span>
    </Link>
  );
}

export function SectionNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="order-3 flex w-full flex-wrap gap-x-5 gap-y-0 border-t border-border/50 sm:order-2 sm:w-auto sm:gap-6 sm:border-t-0">
      {sections.map(({ id, href, label }) => {
        const isActive = pathname === href || pathname === href.slice(0, -1);
        return (
          <Link
            key={id}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`relative -mx-2 inline-flex min-h-[44px] items-center px-2 text-[15px] tracking-normal transition-colors hover:text-foreground ${isActive ? "font-medium text-foreground after:pointer-events-none after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:bg-primary" : "font-normal text-muted-foreground"}`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
