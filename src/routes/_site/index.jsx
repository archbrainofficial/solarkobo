import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import ProofStrip from "@/components/home/ProofStrip";
import GalleryRail from "@/components/home/GalleryRail";
import ServicesSection from "@/components/home/ServicesSection";
import Triad from "@/components/home/Triad";
import Credentials from "@/components/home/Credentials";
import ProcessSection from "@/components/home/ProcessSection";
import CtaBand from "@/components/home/CtaBand";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "SolarKobo — Solar and inverter systems, engineered in Nigeria" },
      {
        name: "description",
        content:
          "Solar panels, inverters and batteries designed by electrical engineers, installed by our own crews and monitored for life. Lagos and nationwide.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <GalleryRail />
      <ServicesSection />
      <Triad />
      <Credentials />
      <ProcessSection />
      <CtaBand />
    </>
  );
}