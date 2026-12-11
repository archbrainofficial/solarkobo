import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { TRIAD } from "@/content/site";
import Reveal from "@/components/site/Reveal";

export default function Triad() {
  return (
    <section className="border-t border-border bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
              Beyond the panels
            </p>
            <h2 className="mt-4 font-heading text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
              Financing, monitoring, and the systems most installers skip.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-px bg-border md:grid-cols-3">
          {TRIAD.map((item, index) => (
            <Reveal key={item.kicker} delay={index * 0.08} className="bg-background">
              <Link
                to={item.to}
                className="group flex h-full flex-col justify-between gap-10 border-t-2 border-transparent p-7 transition-all duration-300 hover:border-accent hover:bg-background lg:p-9"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                    {item.kicker}
                  </p>
                  <h3 className="mt-5 font-heading text-2xl font-semibold leading-[1.14] tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.copy}</p>
                </div>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/70 transition-colors group-hover:text-accent">
                  {item.cta}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}