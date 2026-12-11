import { createFileRoute } from "@tanstack/react-router";
import { Activity, BellRing, Smartphone } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import EnquiryForm from "@/components/contact/EnquiryForm";
import { CONTACT, IMAGES } from "@/content/site";

export const Route = createFileRoute("/_site/power-monitor")({
  head: () => ({
    meta: [
      { title: "Free battery monitoring — SolarKobo" },
      {
        name: "description",
        content:
          "Free battery monitoring for solar systems: we watch charge, discharge and fault patterns and tell you when a battery needs attention.",
      },
    ],
  }),
  component: PowerMonitor,
});

const pillars = [
  {
    icon: Smartphone,
    title: "A spare phone does the sensing",
    copy: "Any old Android phone and its charger, plugged into an inverter outlet, records what the system is doing. No extra hardware to buy.",
  },
  {
    icon: Activity,
    title: "Charge and discharge, logged",
    copy: "We see how often the battery reaches low voltage, how long it holds, and whether it is being over-discharged by heavy loads at night.",
  },
  {
    icon: BellRing,
    title: "You hear about it first",
    copy: "When the pattern points to a failing cell, a wrong charge setting or a load that is too heavy, we tell you what to change before the battery dies.",
  },
];

const requirements = [
  "A solar or inverter system you want watched",
  "One spare Android phone with a charger",
  "An inverter outlet that stays on when the grid is out",
  "Mobile data or Wi-Fi at the phone's location",
];

function PowerMonitor() {
  return (
    <>
      <PageHero
        eyebrow="Free battery monitoring"
        title="Your battery fails quietly. We make it talk."
        intro="Batteries rarely die without warning — the warnings are just invisible. Our monitoring service watches the pattern and tells you what to do about it. Free for systems we support."
        image={IMAGES.battery}
      />

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
          <div className="grid gap-px bg-border md:grid-cols-3">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={index * 0.07} className="bg-background">
                  <div className="h-full p-7 lg:p-9">
                    <span className="flex h-11 w-11 items-center justify-center border border-border text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="mt-6 font-heading text-xl font-medium tracking-tight">
                      {pillar.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {pillar.copy}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
                What you need
              </p>
              <h2 className="mt-4 font-heading text-3xl font-semibold leading-[1.06] tracking-[-0.025em] sm:text-4xl">
                Set up in one visit.
              </h2>
              <ul className="mt-8 space-y-4">
                {requirements.map((item) => (
                  <li
                    key={item}
                    className="border-t border-border pt-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground">
                Monitoring is included free with systems we install. If someone else installed your
                system, we can still onboard it during a maintenance visit.
              </p>

              <div className="mt-10 border-t border-border pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  The apps
                </p>
                <ul className="mt-4 space-y-3 text-sm">
                  <li>
                    <a
                      href="https://play.google.com/store/apps/details?id=com.solarkobo.pmc"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border-b border-foreground/20 pb-1 transition-colors hover:border-foreground"
                    >
                      Power Monitor Companion — for the phone plugged in
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://play.google.com/store/apps/details?id=com.solarkobo.sysmon"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border-b border-foreground/20 pb-1 transition-colors hover:border-foreground"
                    >
                      Power Monitor — for your everyday phone
                    </a>
                  </li>
                </ul>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  Prefer we set it up? Email{" "}
                  <a
                    href={`mailto:${CONTACT.monitorEmail}`}
                    className="text-foreground underline decoration-border underline-offset-4"
                  >
                    {CONTACT.monitorEmail}
                  </a>{" "}
                  or call {CONTACT.phones[1]}.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
                Join the monitoring programme
              </p>
              <EnquiryForm
                source="power-monitor"
                defaultMessage="I would like free battery monitoring for my system. My inverter is a ___ and my battery is a ___."
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}