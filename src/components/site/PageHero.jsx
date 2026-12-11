import { Image } from "@/components/ui/image";

export default function PageHero({ eyebrow, title, intro, image, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-16 pt-36 text-white lg:pb-24 lg:pt-44">
      {image ? (
        <>
          <Image
            src={image}
            alt=""
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            fittingType="fill"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/85 to-ink/45" />
        </>
      ) : (
        <div className="grid-lines-dark absolute inset-0 -z-10 opacity-50" />
      )}

      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-heading text-[10vw] font-semibold leading-[0.94] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}