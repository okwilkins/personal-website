import { ArrowUpRight, Star } from "lucide-react";
import { ResourceLink } from "@/components/resource-link";
import type { GitHubProject } from "@/lib/github";

export function ProjectLinks({ projects, preview = false, headingLevel = "h3" }: {
  projects: GitHubProject[];
  preview?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <div className={preview ? "resource-list resource-grid mt-2" : "resource-list"}>
      <ul className={preview ? "grid gap-y-1 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-2" : undefined}>
        {(preview ? projects.slice(0, 3) : projects).map((project, index) => {
          const isFeatured = preview && index === 0;
          const tags = project.tags
            .filter((tag) => tag.toLowerCase() !== project.name.toLowerCase())
            .slice(0, 4);
          return (
            <li
              key={project.href}
              className={
                isFeatured
                  ? "min-w-0 py-2.5 pb-3 after:pointer-events-none after:absolute after:inset-x-[var(--resource-padding)] after:bottom-0 after:border-t after:border-[#1c1c1c] sm:col-span-2"
                  : "min-w-0 py-2.5"
              }
            >
              <ResourceLink href={project.href}>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <Heading
                        className={
                          isFeatured || headingLevel === "h2"
                            ? "min-w-0 break-words font-mono text-base font-semibold tracking-tight transition-colors group-hover:text-white group-active:text-white sm:text-[17px]"
                            : "min-w-0 break-words font-mono text-[15px] font-semibold tracking-tight transition-colors group-hover:text-white group-active:text-white"
                        }
                      >
                        {project.name}
                      </Heading>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-muted-foreground/70 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      />
                    </div>
                    {project.stars !== null && project.stars > 0 && (
                      <span className="ml-auto inline-flex shrink-0 items-center gap-1 font-mono text-xs tabular-nums text-muted-foreground transition-colors group-hover:text-foreground group-active:text-foreground">
                        <Star aria-hidden="true" className="size-3" />
                        {project.stars.toLocaleString("en-GB")}
                        <span className="sr-only"> GitHub stars</span>
                      </span>
                    )}
                  </div>
                  {project.description && (
                    <p className="mt-2 max-w-[36rem] break-words text-sm leading-[1.75] text-pretty text-muted-foreground transition-colors group-hover:text-foreground group-active:text-foreground">
                      {project.description}
                    </p>
                  )}
                  {tags.length > 0 && (
                    <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground/85 transition-colors group-hover:text-muted-foreground">
                      {tags.map((tag, index) => (
                        <span key={tag} className="inline-flex items-center gap-2">
                          {index > 0 && <span aria-hidden="true" className="text-muted-foreground/60">·</span>}
                          <span>{tag}</span>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </ResourceLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
