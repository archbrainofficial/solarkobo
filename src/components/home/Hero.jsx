import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Image } from "@/components/ui/image";
import { IMAGES } from "@/content/site";
import EngineerCta from "@/components/site/EngineerCta";

const lines = ["Sunlight,", "engineered into", "power you trust."];

const specs = [
  { label: "Operation", value: "Silent" },
  { label: "Fuel", value: "None" },
  { label: "Queues", value: "Never" },
];

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <section ref={ref} className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-white">
      <motion.div style={reduce ? undefined : { y: imageY }} className="absolute inset-0 -z-10">
        <Image
          src={IMAGES.hero}
          alt="Aligned solar array on a modern rooftop"
          className="h-full w-full object-cover"
          fittingType="fill"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/30 to-transparent" />

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: fade }}
        className="mx-auto flex min-h-[100svh] max-w-[1500px] flex-col justify-end px-6 pb-10 pt-32 lg:px-10"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/60"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span>Solar &amp; inverter systems</span>
          <span className="hidden h-px w-8 bg-white/30 sm:block" />
          <span>Lagos · Nationwide</span>
        </motion.div>

        <h1 className="mt-7 font-heading text-[13vw] font-semibold leading-[0.88] tracking-[-0.035em] sm:text-[9vw] lg:text-[7.4rem]">
          {lines.map((line, index) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, delay: 0.12 * index, ease: [0.16, 1, 0.3, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-8 flex max-w-3xl flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            Solar systems and inverters designed by electrical engineers, installed by our own
            crews, and monitored for the life of your battery — across Nigeria.
          </p>
          <div className="flex flex-wrap items-center gap-5 md:shrink-0">
            <EngineerCta />
            <Link
              to="/estimator"
              className="inline-flex min-h-[52px] items-center gap-2 border-b border-white/30 font-mono text-[11px] uppercase tracking-[0.18em] text-white/80 transition-colors hover:border-white hover:text-white"
            >
              Estimate my system
            </Link>
          </div>
        </motion.div>

        <div className="mt-14 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
          {specs.map((spec) => (
            <div key={spec.label}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                {spec.label}
              </p>
              <p className="mt-1 font-heading text-lg font-medium tracking-tight">{spec.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 sm:flex">
          <ArrowDown className="h-3 w-3 animate-bounce" />
          Scroll
        </div>
      </motion.div>
    </section>
  );
}