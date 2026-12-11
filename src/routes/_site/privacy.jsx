import { createFileRoute, Link } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";

export const Route = createFileRoute("/_site/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy — SolarKobo" },
      {
        name: "description",
        content: "How SolarKobo collects, uses and protects the details you send through this site.",
      },
    ],
  }),
  component: Privacy,
});

const sections = [
  {
    title: "What we collect",
    copy: "When you send an enquiry we collect the name, phone number, email address, state, service interest and message you provide. We also collect anonymous usage statistics such as pages viewed.",
  },
  {
    title: "Why we collect it",
    copy: "Only to reply to your enquiry, size a system for you and arrange a survey or installation. We do not sell your details, and we do not add you to marketing lists without asking.",
  },
  {
    title: "Who can see it",
    copy: "Your enquiry is visible to the SolarKobo engineers and staff who handle quotes and installations. It is not shared with third parties except where a partner must fulfil part of your installation.",
  },
  {
    title: "How long we keep it",
    copy: "Enquiry records are kept for as long as needed to serve you and to keep a service history for installed systems. Ask us to delete your record and we will, unless we are required to keep it.",
  },
  {
    title: "Cookies and analytics",
    copy: "This site uses a small amount of browser storage to remember how you interact with the pages. No advertising profiles are built from your visit.",
  },
  {
    title: "Your choices",
    copy: "You can ask us for a copy of what we hold about you, ask us to correct it, or ask us to delete it. Send the request through the contact form and we will confirm within a working week.",
  },
];

function Privacy() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="What we do with your details."
        intro="Short version: we use them to answer your enquiry and install your system. Nothing else."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[900px] px-6 lg:px-10">
          <div className="divide-y divide-border border-t border-border">
            {sections.map((section) => (
              <div key={section.title} className="py-8">
                <h2 className="font-heading text-xl font-medium tracking-tight">{section.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{section.copy}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted-foreground">
            Questions about this policy?{" "}
            <Link to="/contact" className="border-b border-foreground/30 text-foreground">
              Talk to an engineer
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}