import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import EnquiryForm from "@/components/contact/EnquiryForm";
import { CONTACT } from "@/content/site";

export const Route = createFileRoute("/_site/contact")({
  validateSearch: (search) => ({
    spec: typeof search.spec === "string" ? search.spec : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Talk to an engineer — SolarKobo" },
      {
        name: "description",
        content:
          "Send your appliances, roof and budget to a SolarKobo engineer and get a sized solar system with an honest cost.",
      },
    ],
  }),
  component: Contact,
});

const steps = [
  {
    title: "You send the details",
    copy: "Name, phone, state and what you run. Two minutes, no account needed.",
  },
  {
    title: "An engineer calls you",
    copy: "Usually the same day, within one working day at the latest, to confirm loads and roof access.",
  },
  {
    title: "You get a sized proposal",
    copy: "A load schedule, equipment list and cost — with the assumptions written out, so you can compare.",
  },
];

function Contact() {
  const { spec } = Route.useSearch();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to an engineer, not a call centre."
        intro="Tell us what you need to power. We reply with a sized system, an honest cost and the assumptions behind it."
      />

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1500px] gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
          <div>
            <EnquiryForm
              defaultMessage={spec ?? ""}
              source={spec ? "estimator" : "contact"}
            />
          </div>

          <aside className="space-y-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
                What happens next
              </p>
              <ol className="mt-6 space-y-6">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-4 border-t border-border pt-5">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-medium tracking-tight">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {step.copy}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border border-border bg-muted p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Coverage
              </p>
              <p className="mt-3 text-sm leading-relaxed">
                We install across all 36 states and the FCT, working out of Lagos. Survey visits
                outside Lagos are scheduled in batches, so ask about the next available date.
              </p>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Response hours
              </p>
              <p className="mt-3 text-sm leading-relaxed">Monday – Saturday, 8am – 6pm WAT</p>
            </div>

            <div className="border border-border bg-ink p-6 text-ink-foreground">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
                Reach us directly
              </p>
              <div className="mt-4 space-y-2 text-sm">
                <p>
                  <a
                    href={`mailto:${CONTACT.salesEmail}`}
                    className="transition-colors hover:text-accent"
                  >
                    {CONTACT.salesEmail}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${CONTACT.infoEmail}`}
                    className="transition-colors hover:text-accent"
                  >
                    {CONTACT.infoEmail}
                  </a>
                </p>
                <p className="flex flex-wrap gap-x-3">
                  {CONTACT.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="transition-colors hover:text-accent"
                    >
                      {phone}
                    </a>
                  ))}
                </p>
              </div>
              <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/60">
                {CONTACT.address}
              </p>
            </div>

            <div className="border border-border p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Already have a system?
              </p>
              <p className="mt-3 text-sm leading-relaxed">
                We service and repair systems installed by anyone. Mention the inverter and battery
                brand in your message and we will bring the right test equipment.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}