import type { Metadata } from "next";
import { ServiceLinks } from "@/components/service-links";
import { publicServices } from "@/lib/homelab";

export const metadata: Metadata = {
  title: "Services",
  description: "Public tools and services I host on my Kubernetes homelab.",
  alternates: { canonical: "/services/" },
};

export default async function Services() {
  const services = await publicServices();
  const openServices = services.filter((service) => service.access === "public");
  const featuredOpen = openServices.filter((service) => service.featured);
  const otherOpen = openServices.filter((service) => !service.featured);
  const authServices = services.filter((service) => service.access === "auth");
  return (
    <>
      <section className="surface p-6 sm:p-8">
        <h1 className="text-[clamp(1.75rem,10vw,1.875rem)] leading-[1.1] font-semibold tracking-[-0.045em] sm:text-4xl">Services</h1>
        <p className="mt-5 max-w-lg text-sm leading-[1.75] text-muted-foreground">
          Tools and services I host on h8s, my bare-metal Kubernetes homelab.
        </p>
      </section>
      <section className="section surface" aria-label="Homelab services">
        {services.length ? (
          <>
            {openServices.length > 0 && (
              <div>
                <div className="section-title mb-0">
                  <h2>Open tools</h2>
                </div>
                {featuredOpen.length > 0 ? (
                  <>
                    <ServiceLinks services={featuredOpen} featured />
                    {otherOpen.length > 0 && (
                      <div className="mt-2 border-t border-[#1c1c1c] pt-2">
                        <ServiceLinks services={otherOpen} />
                      </div>
                    )}
                  </>
                ) : (
                  <ServiceLinks services={openServices} />
                )}
              </div>
            )}
            {authServices.length > 0 && (
              <div className={openServices.length ? "mt-8" : ""}>
                <div className="section-title mb-2">
                  <h2>Cluster services</h2>
                </div>
                <p className="mb-2 text-sm text-muted-foreground">
                  Authelia sign-in portal and private services behind it.
                </p>
                <ServiceLinks services={authServices} />
              </div>
            )}
          </>
        ) : (
          <p className="text-sm leading-relaxed text-muted-foreground">
            The service list is unavailable right now.{" "}
            <a href="https://github.com/okwilkins/h8s" className="text-link underline underline-offset-4">View h8s on GitHub.</a>
          </p>
        )}
      </section>
    </>
  );
}
