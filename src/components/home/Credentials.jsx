import { CREDENTIALS, PRESS } from "@/content/site";
import Reveal from "@/components/site/Reveal";

export default function Credentials() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-ink-foreground lg:py-28">
      <div className="grid-lines-dark absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-[1500px] gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
              Engineering credentials
            </p>
            <h2 className="mt-4 font-heading text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
              Solar is engineering, not shopping.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/55">
              The difference between a system that lasts a decade and one that fails in eighteen
              months is the calculation behind it. Ours starts with a load schedule and ends with a
              documented handover.
            </p>
            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.22em] text-white/35">
              Covered by
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {PRESS.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-heading text-base font-medium tracking-tight text-white/60 transition-colors hover:text-white"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="divide-y divide-white/10 border-t border-white/10">
          {CREDENTIALS.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.06}>
              <div className="flex gap-6 py-7">
                <span className="font-mono text-[11px] tracking-[0.18em] text-white/35">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-heading text-xl font-medium tracking-tight">{item.title}</h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/55">{item.copy}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}