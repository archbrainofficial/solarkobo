import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/home/CtaBand";
import { GALLERY, IMAGES } from "@/content/site";

export const Route = createFileRoute("/_site/installations")({
  head: () => ({
    meta: [
      { title: "Installations — SolarKobo" },
      {
        name: "description",
        content:
          "Photographs and measured data from solar installations by SolarKobo across Lagos and Nigeria.",
      },
    ],
  }),
  component: Installations,
});

function Installations() {
  return (
    <>
      <PageHero
        eyebrow="Installations"
        title="Measured, mounted, documented."
        intro="A selection of completed and in-progress sites, with the numbers that matter: array size, panel count and battery configuration."
        image={IMAGES.install}
      />

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) * 0.06}>
                <figure className="group relative aspect-[4/5] overflow-hidden bg-ink">
                  <Image
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
                    fittingType="fill"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                      {item.place}
                    </p>
                    <h2 className="mt-1.5 font-heading text-lg font-medium tracking-tight">
                      {item.title}
                    </h2>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-white/25 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/75"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 border-t border-border pt-8">
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Want to see a system near you? Ask for the nearest completed installation and we will
              arrange a visit — there is no better proof than a roof that has been running for two
              years.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}