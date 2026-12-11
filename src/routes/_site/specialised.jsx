import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Image } from "@/components/ui/image";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/home/CtaBand";
import { IMAGES } from "@/content/site";

export const Route = createFileRoute("/_site/specialised")({
  head: () => ({
    meta: [
      { title: "Water pumps and security — SolarKobo" },
      {
        name: "description",
        content:
          "Solar borehole pumps that need no fuel or batteries, plus solar street lighting and CCTV packages for homes, estates and businesses.",
      },
    ],
  }),
  component: Specialised,
});

const pumpPoints = [
  "No batteries, no fuel — the pump runs while the sun is up",
  "Sized to your borehole depth, head and daily water need",
  "Elevated storage tank so water flows at night",
  "Irrigation timers and drip lines on request",
];

const securityPoints = [
  "All-in-one solar street lamps with motion sensing",
  "CCTV cameras on solar-backed power, recording through outages",
  "Estate gate, perimeter and common-area coverage",
  "Remote viewing from your phone, with storage sized to your retention",
];

function Specialised() {
  return (
    <>
      <PageHero
        eyebrow="Specialised systems"
        title="Water that pumps itself. Lights that stay on."
        intro="Two jobs generators do badly and the sun does for free: moving water and keeping watch."
        image={IMAGES.pump}
      />

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1500px] space-y-20 px-6 lg:px-10 lg:space-y-28">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                <Image
                  src={IMAGES.pump}
                  alt="Solar powered borehole pump with storage tank"
                  className="h-full w-full object-cover"
                  fittingType="fill"
                />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
                  Solar water pumps
                </p>
                <h2 className="mt-4 font-heading text-3xl font-semibold leading-[1.06] tracking-[-0.025em] sm:text-4xl">
                  Borehole pumping without a generator or a battery bank.
                </h2>
                <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">
                  A solar pump lifts water into a tank during the day, and gravity does the rest. For
                  farms, estates and compounds where the pump is the biggest load, this is the
                  cheapest way to get water — no fuel runs, no battery to replace.
                </p>
                <ul className="mt-7 space-y-3">
                  {pumpPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-foreground/80">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div className="relative aspect-[4/3] overflow-hidden bg-ink lg:order-2">
                <Image
                  src={IMAGES.street}
                  alt="Solar street light and CCTV camera at dusk"
                  className="h-full w-full object-cover"
                  fittingType="fill"
                />
              </div>
              <div className="lg:order-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
                  Security and lighting
                </p>
                <h2 className="mt-4 font-heading text-3xl font-semibold leading-[1.06] tracking-[-0.025em] sm:text-4xl">
                  Cameras that keep recording when the grid drops.
                </h2>
                <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">
                  Security is worthless if it switches off with the power. We pair solar-backed
                  lighting with CCTV so the perimeter stays lit and recording through the night — the
                  exact hours you need it most.
                </p>
                <ul className="mt-7 space-y-3">
                  {securityPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-foreground/80">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="grid gap-px bg-border md:grid-cols-3">
              {[
                {
                  title: "Farms and estates",
                  copy: "Irrigation and compound water where there is no reliable grid, plus lighting for common areas and gates.",
                },
                {
                  title: "Businesses",
                  copy: "Water for staff and production, and camera coverage that keeps running through outages and fuel shortages.",
                },
                {
                  title: "Homes",
                  copy: "A borehole that fills the tank every day without the generator noise, and lights that never go dark.",
                },
              ].map((item) => (
                <div key={item.title} className="bg-background p-7 lg:p-9">
                  <h3 className="font-heading text-lg font-medium tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.copy}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}