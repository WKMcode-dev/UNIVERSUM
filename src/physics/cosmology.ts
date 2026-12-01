export const AGE_UNIVERSE_YEARS = 13.8e9;
export const CMB_TEMPERATURE_K = 2.72548;
export const CMB_REDSHIFT = 1089.9;
export const PLANCK_TIME_S = 5.391247e-44;
export const PLANCK_TEMPERATURE_K = 1.416784e32;

export function formatScientific(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return '—';
  return value.toExponential(digits).replace('e', ' × 10^');
}

/** Radiation-era approximation: a ∝ t¹ᐟ², T ∝ a⁻¹, H = 1/(2t). */
export function radiationEra(timeSeconds: number, referenceTime = 1e-6, referenceTemperature = 1e13) {
  const t = Math.max(timeSeconds, Number.MIN_VALUE);
  const scaleFactorRatio = Math.sqrt(t / referenceTime);
  return {
    scaleFactorRatio,
    temperatureK: referenceTemperature / scaleFactorRatio,
    hubblePerSecond: 1 / (2 * t),
  };
}

/** Flat ΛCDM age integral approximation using Planck-like parameters. */
export function lcdmScaleFactor(ageFraction: number): number {
  const x = Math.max(0, Math.min(1, ageFraction));
  return Math.pow(x, 2 / 3) * (0.25 + 0.75 * x);
}

export function ageLabel(years: number): string {
  if (years <= 0) return 'início';
  if (years < 1) return `${years.toExponential(1)} anos`;
  if (years < 1e3) return `${years.toFixed(0)} anos`;
  if (years < 1e6) return `${(years / 1e3).toFixed(1)} mil anos`;
  if (years < 1e9) return `${(years / 1e6).toFixed(1)} milhões de anos`;
  return `${(years / 1e9).toFixed(2)} bilhões de anos`;
}
