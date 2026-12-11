import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { GALLERY } from "@/content/site";
import Reveal from "@/components/site/Reveal";

export default function GalleryRail() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
              The evidence
            </p>
            <h2 className="mt-4 max-w-xl font-heading text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
              Real roofs, real numbers.
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Every installation is photographed, measured and logged. Drag through a few of them.
            </p>
            <Link
              to="/installations"
              className="mt-4 inline-flex items-center gap-2 border-b border-foreground/20 pb-1 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors hover:border-foreground"
            >
              See all installations <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 lg:px-10">
        {GALLERY.map((item, index) => (
          <Reveal
            key={item.title}
            delay={index * 0.06}
            className="w-[85vw] shrink-0 snap-start sm:w-[62vw] lg:w-[520px]"
          >
            <article className="group relative aspect-[4/3] overflow-hidden bg-ink">
              <Image
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                fittingType="fill"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                  {item.place}
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-medium tracking-tight">
                  {item.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/25 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}