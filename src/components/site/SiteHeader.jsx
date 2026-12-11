import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { LOGO, NAV } from "@/content/site";
import EngineerCta from "./EngineerCta";

function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <img src={LOGO} alt="" width="40" height="38" className="h-9 w-auto shrink-0" />
      <span className="font-heading text-[15px] font-semibold uppercase tracking-[0.24em]">
        SolarKobo
      </span>
    </span>
  );
}

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border bg-background/90 text-foreground backdrop-blur-xl"
          : "border-b border-transparent text-white",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between gap-6 px-6 lg:px-10">
        <Link to="/" aria-label="SolarKobo home" className="shrink-0">
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "font-mono text-[11px] uppercase tracking-[0.16em] transition-opacity hover:opacity-100",
                pathname === item.to ? "opacity-100" : "opacity-60",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <EngineerCta className="hidden sm:block" label="Talk to an engineer" />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center border border-current/30 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-ink text-ink-foreground lg:hidden">
          <nav className="mx-auto flex max-w-[1500px] flex-col px-6 py-4">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="border-b border-white/10 py-4 font-heading text-xl font-medium"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/contact" className="py-4 font-heading text-xl font-medium text-accent">
              Talk to an engineer
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}