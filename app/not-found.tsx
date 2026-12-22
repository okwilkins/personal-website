import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Not found",
};

export default function NotFound() {
  return (
    <section className="surface guide px-6 py-20 sm:px-8">
      <h1 className="text-[clamp(1.75rem,10vw,1.875rem)] leading-[1.1] font-semibold tracking-[-0.045em] sm:text-4xl">
        404 — Nothing at this address.
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">
        This page may have moved, or never existed.
      </p>
      <nav aria-label="Recovery" className="mt-8 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center text-primary underline underline-offset-4"
        >
          Back to home
        </Link>
        <Link
          href="/experience/"
          className="inline-flex min-h-[44px] items-center text-muted-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
        >
          Experience
        </Link>
        <Link
          href="/projects/"
          className="inline-flex min-h-[44px] items-center text-muted-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
        >
          Projects
        </Link>
        <Link
          href="/services/"
          className="inline-flex min-h-[44px] items-center text-muted-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
        >
          Services
        </Link>
      </nav>
    </section>
  );
}
