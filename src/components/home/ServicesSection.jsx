import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Image } from "@/components/ui/image";
import { SERVICES } from "@/content/site";
import Reveal from "@/components/site/Reveal";

export default function ServicesSection() {
  return (
    <section className="border-t border-border bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
            What we install
          </p>
          <h2 className="mt-4 font-heading text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
            Three ways to leave the generator behind.
          </h2>
        </Reveal>

        <div className="mt-16 space-y-4">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.05}>
              <article className="group grid overflow-hidden border border-border transition-colors hover:border-foreground/30 lg:grid-cols-[1fr_1.1fr]">
                <div className="relative order-2 aspect-[16/10] overflow-hidden bg-ink lg:order-1 lg:aspect-auto lg:min-h-[340px]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05]"
                    fittingType="fill"
                  />
                </div>
                <div className="order-1 flex flex-col justify-between gap-8 p-7 lg:order-2 lg:p-10">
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
                    <h3 className="mt-4 max-w-lg font-heading text-2xl font-semibold leading-[1.12] tracking-[-0.02em] sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
                      {service.copy}
                    </p>
                  </div>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        <span className="text-foreground/80">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <Link
            to="/services"
            className="inline-flex min-h-[48px] items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-primary"
          >
            Compare every service →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}