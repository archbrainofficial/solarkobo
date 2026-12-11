import { Minus, Plus } from "lucide-react";

export default function ApplianceRow({ appliance, qty, hours, onQty, onHours }) {
  const active = qty > 0;

  return (
    <div
      className={`grid grid-cols-[1fr_auto] items-center gap-4 border-t border-border px-4 py-3 transition-colors sm:grid-cols-[1fr_120px_90px] ${
        active ? "bg-primary/[0.04]" : ""
      }`}
    >
      <div>
        <p className="font-heading text-sm font-medium tracking-tight">{appliance.name}</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          {appliance.watts} W
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 sm:justify-start">
        <button
          type="button"
          onClick={() => onQty(Math.max(0, qty - 1))}
          aria-label={`Remove one ${appliance.name}`}
          className="flex h-9 w-9 items-center justify-center border border-border transition-colors hover:border-foreground"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="w-7 text-center font-mono text-sm">{qty}</span>
        <button
          type="button"
          onClick={() => onQty(qty + 1)}
          aria-label={`Add one ${appliance.name}`}
          className="flex h-9 w-9 items-center justify-center border border-border transition-colors hover:border-foreground"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>

      <label className="col-span-2 flex items-center gap-2 sm:col-span-1">
        <input
          type="number"
          min="0"
          max="24"
          step="0.5"
          value={hours}
          onChange={(event) => onHours(Number(event.target.value))}
          aria-label={`Hours per day for ${appliance.name}`}
          className="w-full border border-border bg-background px-2 py-2 text-right font-mono text-xs outline-none focus:border-primary"
        />
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
          h/day
        </span>
      </label>
    </div>
  );
}