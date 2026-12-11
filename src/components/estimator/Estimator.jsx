import { useMemo, useState } from "react";
import { APPLIANCES, PRESETS } from "@/content/appliances";
import { sizeSystem } from "@/lib/estimator";
import ApplianceRow from "./ApplianceRow";
import EstimatorPanel from "./EstimatorPanel";

function buildState() {
  const state = {};
  APPLIANCES.forEach((appliance) => {
    state[appliance.id] = { qty: 0, hours: appliance.hours };
  });
  PRESETS[1].quantities &&
    Object.entries(PRESETS[1].quantities).forEach(([id, qty]) => {
      if (state[id]) state[id].qty = qty;
    });
  return state;
}

export default function Estimator() {
  const [selection, setSelection] = useState(buildState);
  const [preset, setPreset] = useState(PRESETS[1].id);

  const applyPreset = (item) => {
    const next = buildState();
    Object.keys(next).forEach((id) => {
      next[id].qty = 0;
    });
    Object.entries(item.quantities).forEach(([id, qty]) => {
      if (next[id]) next[id].qty = qty;
    });
    setSelection(next);
    setPreset(item.id);
  };

  const change = (id, patch) => {
    setPreset(null);
    setSelection((current) => ({ ...current, [id]: { ...current[id], ...patch } }));
  };

  const rows = APPLIANCES.filter((appliance) => selection[appliance.id].qty > 0).map(
    (appliance) => ({
      name: appliance.name,
      watts: appliance.watts,
      qty: selection[appliance.id].qty,
      hours: selection[appliance.id].hours || 0,
    }),
  );

  const result = useMemo(() => sizeSystem(rows), [rows]);

  const summary = useMemo(() => {
    if (!rows.length) return "";
    const loads = rows.map((row) => `${row.name} ×${row.qty} at ${row.hours}h`).join(", ");
    return `Estimator result — ${result.inverterKva} kVA inverter, ${result.batteryKwh} kWh battery bank, ${result.pvKwp} kWp array (${result.panels} × 550 W). Daily use ${(result.dailyWh / 1000).toFixed(1)} kWh, peak load ${(result.peakW / 1000).toFixed(1)} kW. Loads: ${loads}.`.slice(
      0,
      1500,
    );
  }, [rows, result]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
      <div className="border border-border bg-background">
        <div className="flex flex-wrap items-center gap-2 border-b border-border p-4">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Start from
          </span>
          {PRESETS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => applyPreset(item)}
              className={`min-h-[40px] border px-3 text-left font-heading text-xs font-medium transition-colors ${
                preset === item.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden grid-cols-[1fr_120px_90px] gap-4 border-b border-border bg-muted px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground sm:grid">
          <span>Appliance</span>
          <span>Quantity</span>
          <span className="text-right">Hours</span>
        </div>

        <div className="max-h-[560px] overflow-y-auto">
          {APPLIANCES.map((appliance) => (
            <ApplianceRow
              key={appliance.id}
              appliance={appliance}
              qty={selection[appliance.id].qty}
              hours={selection[appliance.id].hours}
              onQty={(qty) => change(appliance.id, { qty })}
              onHours={(hours) => change(appliance.id, { hours: Math.min(24, Math.max(0, hours)) })}
            />
          ))}
        </div>

        <p className="border-t border-border p-4 text-xs leading-relaxed text-muted-foreground">
          Hours are how long each appliance runs per day. A fridge cycles, so eight hours of
          compressor time is realistic for a full day of cooling.
        </p>
      </div>

      <EstimatorPanel result={result} summary={summary} />
    </div>
  );
}