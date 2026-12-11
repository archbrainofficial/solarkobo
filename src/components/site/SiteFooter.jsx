import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { CONTACT, LOGO, NAV } from "@/content/site";

const serviceLinks = [
  { label: "Full solar installation", to: "/services" },
  { label: "Partial installation", to: "/services" },
  { label: "Maintenance and repair", to: "/services" },
  { label: "Energy audit", to: "/services" },
  { label: "Solar water pumps", to: "/specialised" },
  { label: "Lighting and CCTV", to: "/specialised" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-[1500px] px-6 pb-10 pt-20 lg:px-10">
        <div className="grid gap-14 border-b border-white/10 pb-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <img src={LOGO} alt="SolarKobo" width="56" height="53" className="mb-6 h-12 w-auto" />
            <p className="font-heading text-3xl font-semibold leading-[1.05] tracking-tight">
              Solar and inverter systems,
              <br />
              engineered for Nigeria.
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
              Design, installation and long-term care. We work nationwide from Lagos, and we
              service systems installed by anyone.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex min-h-[48px] items-center gap-2 border-b border-accent pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-accent"
            >
              Talk to an engineer <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
              Services
            </p>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
              Where we work
            </p>
            <p className="mt-5 text-sm leading-relaxed text-white/70">{CONTACT.address}</p>
            <div className="mt-5 space-y-2 text-sm text-white/70">
              <p>
                <a href={`mailto:${CONTACT.salesEmail}`} className="transition-colors hover:text-white">
                  {CONTACT.salesEmail}
                </a>
              </p>
              <p className="flex flex-wrap gap-x-3">
                {CONTACT.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="transition-colors hover:text-white"
                  >
                    {phone}
                  </a>
                ))}
              </p>
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
              Response hours
            </p>
            <p className="mt-2 text-sm text-white/70">Monday – Saturday, 8am – 6pm WAT</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono uppercase tracking-[0.16em]">
            © {new Date().getFullYear()} SolarKobo. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-white/70">
              Privacy policy
            </Link>
            <Link to="/contact" className="transition-colors hover:text-white/70">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}