import { Image } from "@/components/ui/image";
import { IMAGES, PROCESS } from "@/content/site";
import Reveal from "@/components/site/Reveal";

export default function ProcessSection() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-start">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
              How it goes
            </p>
            <h2 className="mt-4 font-heading text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
              Survey, design, install, monitor.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              A typical home system is surveyed and designed within a week, installed in two days
              in Lagos, and commissioned before we leave the site.
            </p>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden bg-ink">
              <Image
                src={IMAGES.install}
                alt="Technician tightening a solar mounting rail"
                className="h-full w-full object-cover"
                fittingType="fill"
              />
            </div>
          </Reveal>

          <div className="grid gap-px bg-border sm:grid-cols-2 lg:mt-16">
            {PROCESS.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.07} className="bg-background">
                <div className="flex h-full flex-col gap-6 p-7">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-primary">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-medium tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}