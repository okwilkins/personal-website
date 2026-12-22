import { ArrowUpRight, KeyRound, Lock } from "lucide-react";
import { ResourceLink } from "@/components/resource-link";
import type { PublicService } from "@/lib/homelab";

export function ServiceLinks({ services, preview = false, headingLevel = "h3" }: {
  services: PublicService[];
  preview?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <div className="resource-list resource-grid mt-2">
      <ul className="grid gap-y-1 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-2">
        {(preview ? services.slice(0, 2) : services).map((service) => (
          <li key={service.href} className="min-w-0 py-1">
            <ResourceLink href={service.href}>
              <div className="flex h-full min-w-0 flex-1 flex-col">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <div className="flex min-w-0 items-center gap-1.5">
                    <Heading
                      className={`min-w-0 break-words font-mono text-[15px] font-semibold tracking-tight transition-colors group-hover:text-white group-active:text-white ${service.access === "auth" ? "text-foreground/85" : ""}`}
                    >
                      {service.name}
                    </Heading>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-muted-foreground/70 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    />
                  </div>
                  {service.access === "auth" && (
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-normal text-muted-foreground transition-colors group-hover:text-foreground group-active:text-foreground">
                      {service.name.toLowerCase() === "authelia" ? (
                        <>
                          <KeyRound aria-hidden="true" className="size-3" />
                          Auth portal
                        </>
                      ) : (
                        <>
                          <Lock aria-hidden="true" className="size-3" />
                          SSO<span className="sr-only"> (sign-in required)</span>
                        </>
                      )}
                    </span>
                  )}
                </div>
                {service.description && (
                  <p className="mt-2 max-w-[36rem] break-words text-sm leading-[1.75] text-pretty text-muted-foreground transition-colors group-hover:text-foreground group-active:text-foreground">{service.description}</p>
                )}
                <p className="mt-auto truncate pt-2 font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground group-active:text-foreground">{new URL(service.href).hostname}</p>
              </div>
            </ResourceLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
