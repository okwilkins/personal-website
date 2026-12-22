import type { Metadata } from "next";
import { Speaking } from "@/components/speaking";
import { education, experience, experienceIntro, skills } from "@/data/site";

export const metadata: Metadata = {
  title: "Experience",
  description: experienceIntro.join(" "),
  alternates: { canonical: "/experience/" },
};

export default function Experience() {
  return (
    <>
      <section className="surface p-6 sm:p-8">
        <h1 className="text-[clamp(1.75rem,10vw,1.875rem)] leading-[1.1] font-semibold tracking-[-0.045em] sm:text-4xl">
          Experience
        </h1>
        <p className="mt-5 max-w-[34rem] text-sm leading-[1.75] text-pretty text-muted-foreground">
          Production LLM inference platforms on AWS EKS, GPU systems engineering, and end-to-end data/ML infrastructure.
        </p>
        <nav aria-label="On this page" className="mt-4 -ml-2 flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs">
          <a href="#skills-heading" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-muted-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary">
            Skills
          </a>
          <a href="#work-heading" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-muted-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary">
            Work
          </a>
          <a href="#education-heading" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-muted-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary">
            Education
          </a>
          <a href="#talks" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-muted-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary">
            Talks
          </a>
        </nav>
      </section>

      <section className="section surface" aria-labelledby="skills-heading">
        <div className="section-title mb-3">
          <h2 id="skills-heading">Skills</h2>
        </div>
        <ul aria-labelledby="skills-heading" className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted-foreground">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section className="section surface" aria-labelledby="work-heading">
        <div className="section-title mb-0">
          <h2 id="work-heading">Professional Experience</h2>
        </div>
        <div className="-ml-1 pl-1">
          <ol aria-label="Professional experience" className="ml-[6px]">
            {experience.map((item, index) => (
              <li
                key={item.company}
                className="relative min-w-0 py-5 pl-[24px] not-last:before:pointer-events-none not-last:before:absolute not-last:before:top-[30px] not-last:before:-bottom-[30px] not-last:before:-left-[0.5px] not-last:before:w-px not-last:before:bg-foreground/15"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-6.5 -left-[4.5px] size-2 rounded-full ring-4 ring-background ${index === 0 ? "bg-primary" : "bg-muted-foreground/50"}`}
                />
                <div className="flex flex-col items-start gap-y-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-4">
                  <h3 className="text-base font-semibold tracking-tight sm:text-[17px]">
                    {item.company}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {item.period}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{item.title}</p>
                <ul className="mt-4 max-w-[34rem] list-none space-y-2.5 break-words pl-0 text-sm leading-[1.75] text-pretty text-muted-foreground">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="relative min-w-0 pl-[20px] before:pointer-events-none before:absolute before:left-0 before:text-muted-foreground/45 before:content-['—']"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section surface" aria-labelledby="education-heading">
        <div className="section-title">
          <h2 id="education-heading">Education</h2>
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-base font-semibold tracking-tight sm:text-[17px]">{education.institution}</h3>
          <span className="font-mono text-xs tabular-nums text-muted-foreground">{education.period}</span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{education.degree}</p>
      </section>
      <Speaking />
    </>
  );
}
