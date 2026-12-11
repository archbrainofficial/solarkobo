import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Estimator from "@/components/estimator/Estimator";

export const Route = createFileRoute("/_site/estimator")({
  head: () => ({
    meta: [
      { title: "Solar cost estimator — SolarKobo" },
      {
        name: "description",
        content:
          "Build your appliance list and see the inverter, battery bank and array size you need, with an indicative installed cost.",
      },
    ],
  }),
  component: EstimatorPage,
});

const assumptions = [
  { label: "Sun hours", value: "4.5 peak hours/day" },
  { label: "System efficiency", value: "75% derating" },
  { label: "Battery depth", value: "90% usable" },
  { label: "Panel size", value: "550 W modules" },
];

function EstimatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Estimator"
        title="Size your system in two minutes."
        intro="Pick what you run and how long for. The calculator returns the inverter, battery bank and array you need — plus a planning cost, before anyone calls you."
      />

      <section className="bg-muted py-14 lg:py-20">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
          <Estimator />

          <Reveal className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-4">
            {assumptions.map((item) => (
              <div key={item.label} className="bg-background p-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-1.5 font-heading text-sm font-medium tracking-tight">
                  {item.value}
                </p>
              </div>
            ))}
          </Reveal>

          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            This is an engineering sizing model, not a quotation. It assumes lithium batteries,
            average Nigerian sun and a well-ventilated inverter location. An engineer confirms the
            final design after measuring your actual loads and checking the roof.
          </p>
        </div>
      </section>
    </>
  );
}