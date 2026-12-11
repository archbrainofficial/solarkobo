import { PROOF } from "@/content/site";

const marquee = [
  "Load schedules",
  "Earthing",
  "Circuit isolation",
  "Battery health",
  "Surge protection",
  "Solar sizing",
  "Commissioning",
  "Aftercare",
];

export default function ProofStrip() {
  return (
    <section className="border-b border-border bg-muted">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        <div className="grid grid-cols-2 divide-border md:grid-cols-4 md:divide-x">
          {PROOF.map((item) => (
            <div key={item.label} className="border-b border-border py-7 md:border-b-0 md:px-8 md:py-9 md:first:pl-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-2 font-heading text-xl font-medium tracking-tight">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="marquee-wrap overflow-hidden border-t border-border py-3">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {marquee.map((word) => (
                <span
                  key={`${copy}-${word}`}
                  className="flex items-center gap-6 px-6 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground"
                >
                  {word}
                  <span className="h-1 w-1 rounded-full bg-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}