import { ArrowUpRight } from "lucide-react";
import { ResourceLink } from "@/components/resource-link";
import { talk } from "@/data/site";

export function Speaking() {
  return (
    <section id="talks" className="section surface" aria-labelledby="speaking-heading">
      <div className="section-title mb-0">
        <h2 id="speaking-heading">Talks</h2>
      </div>
      <div className="resource-list py-2">
        <ResourceLink href={talk.href}>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <h3 className="min-w-0 text-base font-semibold tracking-tight transition-colors group-hover:text-white group-active:text-white sm:text-[17px]">
                {talk.title}
              </h3>
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 shrink-0 text-primary opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100"
              />
            </div>
            <p className="mt-1.5 font-mono text-xs tabular-nums text-muted-foreground transition-colors group-hover:text-foreground group-active:text-foreground">
              {talk.event} · {talk.date}
            </p>
            <p className="mt-2 max-w-[34rem] text-sm leading-[1.7] text-foreground/85 transition-colors group-hover:text-foreground group-active:text-foreground">
              {talk.subtitle}
            </p>
            <p className="mt-2 max-w-[34rem] text-sm leading-[1.75] text-pretty text-muted-foreground transition-colors group-hover:text-foreground group-active:text-foreground">
              {talk.description}
            </p>
          </div>
        </ResourceLink>
      </div>
    </section>
  );
}
