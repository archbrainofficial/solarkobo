import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { formatNaira } from "@/lib/estimator";

export default function EstimatorPanel({ result, summary }) {
  const empty = result.dailyWh === 0;

  const stats = [
    { label: "Inverter", value: `${result.inverterKva.toFixed(1)} kVA` },
    { label: "Battery bank", value: `${result.batteryKwh.toFixed(1)} kWh` },
    { label: "Array", value: `${result.pvKwp.toFixed(1)} kWp` },
    { label: "Panels", value: `${result.panels} × 550 W` },
  ];

  return (
    <div className="border border-border bg-ink p-6 text-white lg:sticky lg:top-24 lg:p-8">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
        Your system, sized
      </p>

      {empty ? (
        <p className="mt-6 text-sm leading-relaxed text-white/60">
          Add a few appliances on the left and the sizing appears here — inverter, battery bank and
          array, calculated from your own numbers.
        </p>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-px bg-white/15">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-ink p-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
                  {stat.label}
                </p>
                <p className="mt-1.5 font-heading text-xl font-medium tracking-tight">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-white/15 pt-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
              Indicative installed cost
            </p>
            <p className="mt-2 font-heading text-2xl font-semibold tracking-tight">
              {formatNaira(result.low)} – {formatNaira(result.high)}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-white/45">
              Planning figure based on typical equipment costs. Roof access, cable runs and battery
              brand move the final number, which an engineer confirms after a survey.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
            <span>
              Daily use
              <span className="mt-1 block font-heading text-sm normal-case tracking-normal text-white">
                {(result.dailyWh / 1000).toFixed(1)} kWh
              </span>
            </span>
            <span>
              Peak load
              <span className="mt-1 block font-heading text-sm normal-case tracking-normal text-white">
                {(result.peakW / 1000).toFixed(1)} kW
              </span>
            </span>
          </div>
        </>
      )}

      <Link
        to="/contact"
        search={{ spec: summary }}
        className="mt-7 flex min-h-[52px] items-center justify-between gap-3 bg-accent px-5 font-heading text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
      >
        Send this to an engineer
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </div>
  );
}