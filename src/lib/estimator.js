// Indicative sizing model. Costs are planning figures for a typical Nigerian
// installation and are confirmed by an engineer after a survey.
export const RATES = {
  batteryPerKwh: 380000,
  solarPerKwp: 480000,
  inverterPerKva: 190000,
  balanceOfSystem: 0.18,
  installFlat: 150000,
  panelWatts: 550,
  sunHours: 4.5,
  systemEfficiency: 0.75,
  usableBattery: 0.9 * 0.85,
};

const roundUp = (value, step) => Math.ceil(value / step) * step;

export function sizeSystem(rows) {
  const dailyWh = rows.reduce((total, row) => total + row.watts * row.qty * row.hours, 0);
  const peakW = rows.reduce((total, row) => total + row.watts * row.qty, 0);

  if (dailyWh <= 0) {
    return { dailyWh: 0, peakW: 0, inverterKva: 0, batteryKwh: 0, pvKwp: 0, panels: 0, low: 0, high: 0 };
  }

  const inverterKva = Math.max(1, roundUp((peakW * 1.25) / 1000, 0.5));
  const batteryKwh = roundUp(dailyWh / 1000 / RATES.usableBattery, 0.5);
  const pvKwp = roundUp(dailyWh / 1000 / (RATES.sunHours * RATES.systemEfficiency), 0.1);
  const panels = Math.ceil((pvKwp * 1000) / RATES.panelWatts);

  const equipment =
    batteryKwh * RATES.batteryPerKwh +
    pvKwp * RATES.solarPerKwp +
    inverterKva * RATES.inverterPerKva;
  const total = equipment * (1 + RATES.balanceOfSystem) + RATES.installFlat;

  return {
    dailyWh: Math.round(dailyWh),
    peakW: Math.round(peakW),
    inverterKva,
    batteryKwh,
    pvKwp,
    panels,
    low: Math.round((total * 0.92) / 10000) * 10000,
    high: Math.round((total * 1.12) / 10000) * 10000,
  };
}

export function formatNaira(value) {
  return `₦${new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(value)}`;
}