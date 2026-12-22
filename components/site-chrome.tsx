import { MobileBackgroundToggle } from "@/components/background-view";
import { Button } from "@/components/ui/button";
import { CopyEmail } from "@/components/copy-email";
import { HomeLink, SectionNav } from "@/components/section-nav";
import { socialIcons } from "@/components/social-icons";
import { site, socials } from "@/data/site";

export function SiteHeader() {
  return (
    <header id="site-header" className="surface guide sticky top-0 z-30 px-6 sm:px-8">
      <div className="flex flex-wrap items-center gap-x-3 text-muted-foreground sm:gap-x-6">
        <HomeLink />
        <SectionNav />
        <div
          className="order-2 -mr-[12px] ml-auto flex flex-wrap items-center sm:order-3"
          aria-label="Social links"
        >
          {socials.map((social) => {
            const Icon = socialIcons[social.icon];
            return (
              <Button
                key={social.label}
                variant="ghost"
                size="icon"
                asChild
                className="size-[44px] text-muted-foreground hover:bg-transparent hover:text-foreground focus-visible:-outline-offset-2 dark:hover:bg-transparent"
              >
                <a
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  target="_blank"
                  rel="me noopener noreferrer"
                >
                  <Icon aria-hidden="true" className="size-4 sm:size-4.5" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Button>
            );
          })}
          <CopyEmail email={site.email} />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="surface guide flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-6 py-4 text-xs text-muted-foreground sm:gap-x-6 sm:px-8 sm:py-5">
      <span>
        © {new Date().getFullYear()} {site.name}
      </span>
      <div className="flex items-center gap-x-4 sm:gap-x-5">
        <a
          href="https://github.com/okwilkins/personal-website"
          target="_blank"
          rel="noopener noreferrer"
          className="text-link inline-flex min-h-[44px] min-w-[44px] items-center underline-offset-4 hover:underline"
        >
          Source<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <MobileBackgroundToggle />
      </div>
    </footer>
  );
}
