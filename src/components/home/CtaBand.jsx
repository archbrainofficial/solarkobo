import { Link } from "@tanstack/react-router";
import EngineerCta from "@/components/site/EngineerCta";
import Reveal from "@/components/site/Reveal";

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-primary-foreground lg:py-24">
      <div className="grid-lines-dark absolute inset-0 opacity-40" />
      <div className="relative mx-auto flex max-w-[1500px] flex-col gap-10 px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/60">
            Next step
          </p>
          <h2 className="mt-4 max-w-2xl font-heading text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
            Tell us what you need to power.
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/70">
            Send us your appliances, your roof and your budget. An engineer replies with a sized
            system and an honest cost — not a sales pitch.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-wrap items-center gap-5">
          <EngineerCta label="Talk to an engineer" />
          <Link
            to="/estimator"
            className="inline-flex min-h-[52px] items-center border border-white/40 px-6 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white/10"
          >
            Estimate my system
          </Link>
        </Reveal>
      </div>
    </section>
  );
}