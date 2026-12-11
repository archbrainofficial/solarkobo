import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/home/CtaBand";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/_site/financing")({
  head: () => ({
    meta: [
      { title: "Solar financing — SolarKobo" },
      {
        name: "description",
        content:
          "Spread the cost of a solar system over months. Terms agreed before installation, with the full cost of ownership written down.",
      },
    ],
  }),
  component: Financing,
});

const steps = [
  {
    step: "01",
    title: "Agree the system",
    copy: "We size the system first, so the amount being financed is a real number with a real equipment list behind it.",
  },
  {
    step: "02",
    title: "Agree the terms",
    copy: "Deposit and instalment plan are written into the quotation before a single panel is ordered. Nothing changes after installation.",
  },
  {
    step: "03",
    title: "Install, then pay down",
    copy: "The system goes in and starts saving you generator fuel from day one, while the balance is spread over the agreed months.",
  },
];

const included = [
  "Equipment, installation and commissioning in one amount",
  "Written terms — deposit, instalments and dates",
  "No hidden charges added after commissioning",
  "Monitoring included so faults do not shorten the battery's life",
];

const faqs = [
  {
    q: "Who is financing for?",
    a: "Homes and small businesses that need the system now but would rather not pay the full amount at once. It suits buyers who can show a steady income and a clear site for installation.",
  },
  {
    q: "What does the deposit cover?",
    a: "The deposit is agreed per project and covers part of the equipment. The balance is spread over the instalment period written into your quotation.",
  },
  {
    q: "Can I pay off early?",
    a: "Yes. Tell us in writing and we will recalculate the outstanding balance without penalty.",
  },
  {
    q: "What happens if a component fails during the plan?",
    a: "Faults found at commissioning are fixed at our cost. After handover, component warranties apply and our maintenance service keeps the system within specification so warranty claims stay valid.",
  },
  {
    q: "Do you finance maintenance or upgrades?",
    a: "Yes — battery replacement and array expansion on systems we installed can be added to an existing plan or set up as a new one.",
  },
];

function Financing() {
  return (
    <>
      <PageHero
        eyebrow="Solar financing"
        title="Go solar now, spread the cost."
        intro="A working solar system stops the fuel spending immediately. Financing lets you start that saving before you have saved the full amount."
      />

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
          <div className="grid gap-px bg-border md:grid-cols-3">
            {steps.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.07} className="bg-background">
                <div className="h-full p-7 lg:p-9">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-primary">
                    {item.step}
                  </span>
                  <h2 className="mt-5 font-heading text-xl font-medium tracking-tight">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
                What is covered
              </p>
              <h2 className="mt-4 font-heading text-3xl font-semibold leading-[1.06] tracking-[-0.025em] sm:text-4xl">
                One amount, everything included.
              </h2>
              <ul className="mt-8 space-y-4">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-t border-border pt-4 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
                Questions
              </p>
              <Accordion type="single" collapsible className="mt-4">
                {faqs.map((faq) => (
                  <AccordionItem key={faq.q} value={faq.q} className="border-border">
                    <AccordionTrigger className="text-left font-heading text-base font-medium tracking-tight hover:no-underline">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}