import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Image } from "@/components/ui/image";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import EngineerCta from "@/components/site/EngineerCta";
import { IMAGES, SERVICES } from "@/content/site";

export const Route = createFileRoute("/_site/services")({
  head: () => ({
    meta: [
      { title: "Services — SolarKobo" },
      {
        name: "description",
        content:
          "Full solar installation, inverter-only and solar-only add-ons, maintenance, repair and energy audits across Nigeria.",
      },
    ],
  }),
  component: Services,
});

const auditPoints = [
  "Appliance-by-appliance load measurement",
  "Which circuits can be isolated, and which must stay on the grid",
  "Battery bank size for the hours you actually need",
  "A written report you can take to any installer",
];

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Every part of the system, one team."
        intro="From a single inverter in a flat to a full roof array on an estate, the work is designed, installed and commissioned by our own engineers."
        image={IMAGES.hero}
      />

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
          <div className="space-y-16 lg:space-y-24">
            {SERVICES.map((service, index) => (
              <Reveal key={service.id}>
                <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                  <div
                    className={`relative aspect-[4/3] overflow-hidden bg-ink ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover"
                      fittingType="fill"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                        {service.index}
                      </span>
                      <span className="h-px w-8 bg-border" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                        {service.kicker}
                      </span>
                    </div>
                    <h2 className="mt-4 max-w-lg font-heading text-3xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">
                      {service.copy}
                    </p>
                    <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-sm">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                          <span className="text-foreground/80">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1500px] gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
              Energy audit
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-[1.06] tracking-[-0.025em] sm:text-4xl">
              Not sure what you need? Start with the numbers.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
              Most oversized systems are bought, not designed. An audit measures what your building
              actually draws and recommends the smallest system that does the job — which is usually
              the cheapest one.
            </p>
            <div className="mt-8">
              <EngineerCta label="Book an audit" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="bg-background p-7 lg:p-9">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              What the audit covers
            </p>
            <ul className="mt-6 divide-y divide-border border-t border-border">
              {auditPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 py-4 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}