/** Shared astronomical unit conversions and scale helpers. */
export const AstronomyUnits = Object.freeze({
  AU_METERS: 149_597_870_700,
  LIGHT_YEAR_METERS: 9.4607304725808e15,
  PARSEC_METERS: 3.0856775814913673e16,
  JULIAN_YEAR_SECONDS: 31_557_600,
  SOLAR_MASS_KG: 1.98847e30,
  EARTH_MASS_KG: 5.9722e24,
  EARTH_RADIUS_METERS: 6_371_000,
  SPEED_OF_LIGHT_M_S: 299_792_458,
  GRAVITATIONAL_CONSTANT_SI: 6.67430e-11
});

export function auToMeters(au: number): number {
  assertFinite(au);
  return au * AstronomyUnits.AU_METERS;
}
export function metersToAU(meters: number): number {
  assertFinite(meters);
  return meters / AstronomyUnits.AU_METERS;
}
export function lightYearsToAU(lightYears: number): number {
  assertFinite(lightYears);
  return lightYears * AstronomyUnits.LIGHT_YEAR_METERS / AstronomyUnits.AU_METERS;
}
export function auToLightYears(au: number): number {
  assertFinite(au);
  return au * AstronomyUnits.AU_METERS / AstronomyUnits.LIGHT_YEAR_METERS;
}
export function parsecsToLightYears(parsecs: number): number {
  assertFinite(parsecs);
  return parsecs * AstronomyUnits.PARSEC_METERS / AstronomyUnits.LIGHT_YEAR_METERS;
}
function assertFinite(value: number): void {
  if (!Number.isFinite(value)) throw new Error("Unit conversion input must be finite.");
}
