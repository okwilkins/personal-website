import Link from "next/link";
import { ServiceLinks } from "@/components/service-links";
import { ProjectLinks } from "@/components/project-links";
import { experience, site } from "@/data/site";
import { githubProjects } from "@/lib/github";
import { publicServices } from "@/lib/homelab";

export default async function Home() {
  const recentExperience = experience.slice(0, 2);
  const [selectedProjects, services] = await Promise.all([
    githubProjects(),
    publicServices(),
  ]);
  const openServices = services.filter((service) => service.access === "public");
  return (
    <>
      <section
        className="surface px-6 py-5 sm:px-8 sm:py-7"
        aria-labelledby="profile-heading"
      >
        <h1
          id="profile-heading"
          className="text-[clamp(2rem,12vw,2.75rem)] leading-[1.06] font-semibold tracking-[-0.03em] sm:text-[3.75rem]"
        >
          {site.name}
        </h1>
        <p className="mt-2.5 flex flex-col gap-y-0.5 text-base tracking-[-0.015em] sm:flex-row sm:items-center sm:gap-x-2 sm:text-lg">
          <span className="text-primary">{site.role}</span>
          <span aria-hidden="true" className="hidden text-muted-foreground/50 sm:inline">·</span>
          <span className="text-muted-foreground">{site.location}</span>
        </p>
        <p className="mt-5 max-w-[34rem] text-[15px] leading-[1.7] text-pretty text-muted-foreground sm:text-base">
          {[site.intro, site.tagline, ...site.interests].join(" ")}
        </p>
      </section>

      <section
        id="experience"
        className="section surface"
        aria-labelledby="experience-heading"
      >
        <div className="section-title mb-0">
          <h2 id="experience-heading">Experience</h2>
        </div>
        <div className="-ml-1 pl-1">
          <ol className="ml-[6px]">
            {recentExperience.map((item, index) => (
              <li
                key={item.company}
                className="relative py-4 pl-6 not-last:before:pointer-events-none not-last:before:absolute not-last:before:top-[26px] not-last:before:-bottom-[26px] not-last:before:-left-[0.5px] not-last:before:w-px not-last:before:bg-foreground/15"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-5.5 -left-[4.5px] size-2 rounded-full ring-4 ring-background ${index === 0 ? "bg-primary" : "bg-muted-foreground/50"}`}
                />
                <div className="flex flex-col items-start gap-y-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-4">
                  <h3 className="text-base font-semibold tracking-tight sm:text-[17px]">
                    {item.company}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {item.title}
                </p>
                <p className="mt-1.5 max-w-[33rem] text-sm leading-[1.75] text-pretty text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <Link
          href="/experience/"
          className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
        >
          Full experience
        </Link>
      </section>

      <section
        id="projects"
        className="section surface"
        aria-labelledby="projects-heading"
      >
        <div className="section-title mb-0">
          <h2 id="projects-heading">Projects</h2>
        </div>
        <ProjectLinks projects={selectedProjects} preview />
        <Link
          href="/projects/"
          className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
        >
          All projects
        </Link>
      </section>
      <section id="services" className="section surface" aria-labelledby="services-heading">
        <div className="section-title mb-0">
          <h2 id="services-heading">Services</h2>
        </div>
        {services.length > 0 && openServices.length === 0 && (
          <p className="mt-2 font-mono text-xs text-pretty text-muted-foreground">
            Private services on h8s (Authelia sign-in required).
          </p>
        )}
        {services.length > 0 ? <ServiceLinks services={openServices.length ? openServices : services} preview /> : (
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            The service list is unavailable right now.{" "}
            <a href="https://github.com/okwilkins/h8s" className="text-link underline underline-offset-4">View h8s on GitHub.</a>
          </p>
        )}
        <Link
          href="/services/"
          className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
        >
          All services
        </Link>
      </section>
    </>
  );
}
