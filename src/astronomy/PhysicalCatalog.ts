/**
 * Selected physical properties compiled from NASA NSSDC Planetary Fact Sheets
 * and JPL Solar System Dynamics physical-parameter tables.
 * Values are reference data, not live measurements; some vary slightly by source.
 * Sources: https://nssdc.gsfc.nasa.gov/planetary/factsheet/
 *          https://ssd.jpl.nasa.gov/planets/phys_par.html
 */
export interface PhysicalBodyData {
  meanRadiusKm: number;
  massKg: number;
  meanDensityKgM3: number;
  siderealRotationDays: number;
  orbitalPeriodDays?: number;
  orbitalPeriodYears?: number;
  axialTiltDeg?: number;
  equatorialGravityMS2?: number;
  meanTemperatureC?: number;
  physicalNotes?: string;
}

export const PHYSICAL_CATALOG: Record<string, PhysicalBodyData> = {
  Mercury: { meanRadiusKm:2439.7,massKg:3.30103e23,meanDensityKgM3:5429,siderealRotationDays:58.6462,orbitalPeriodDays:87.969,orbitalPeriodYears:.2408467,axialTiltDeg:.034,equatorialGravityMS2:3.7,meanTemperatureC:167 },
  Venus: { meanRadiusKm:6051.8,massKg:4.86731e24,meanDensityKgM3:5243,siderealRotationDays:-243.0185,orbitalPeriodDays:224.701,orbitalPeriodYears:.615197,axialTiltDeg:177.36,equatorialGravityMS2:8.87,meanTemperatureC:464,physicalNotes:"Retrograde spin; rotation period is sidereal, not solar day." },
  Earth: { meanRadiusKm:6371.0,massKg:5.9722e24,meanDensityKgM3:5513,siderealRotationDays:.99726968,orbitalPeriodDays:365.256,orbitalPeriodYears:1,axialTiltDeg:23.439,equatorialGravityMS2:9.81,meanTemperatureC:15 },
  Mars: { meanRadiusKm:3389.5,massKg:6.41691e23,meanDensityKgM3:3933,siderealRotationDays:1.025957,orbitalPeriodDays:686.98,orbitalPeriodYears:1.8808,axialTiltDeg:25.19,equatorialGravityMS2:3.71,meanTemperatureC:-65 },
  Jupiter: { meanRadiusKm:69911,massKg:1.89813e27,meanDensityKgM3:1326,siderealRotationDays:.41354,orbitalPeriodDays:4332.589,orbitalPeriodYears:11.862,axialTiltDeg:3.13,equatorialGravityMS2:24.79,meanTemperatureC:-110,physicalNotes:"Mean radius; equatorial cloud-top radius is larger due to flattening." },
  Saturn: { meanRadiusKm:58232,massKg:5.6834e26,meanDensityKgM3:687,siderealRotationDays:.44401,orbitalPeriodDays:10747,orbitalPeriodYears:29.457,axialTiltDeg:26.73,equatorialGravityMS2:10.44,meanTemperatureC:-140 },
  Uranus: { meanRadiusKm:25362,massKg:8.681e25,meanDensityKgM3:1270,siderealRotationDays:-.71833,orbitalPeriodDays:30589,orbitalPeriodYears:84.0168,axialTiltDeg:97.77,equatorialGravityMS2:8.69,meanTemperatureC:-195,physicalNotes:"Retrograde-like rotation due to extreme axial tilt." },
  Neptune: { meanRadiusKm:24622,massKg:1.02409e26,meanDensityKgM3:1638,siderealRotationDays:.67125,orbitalPeriodDays:59800,orbitalPeriodYears:164.791,axialTiltDeg:28.32,equatorialGravityMS2:11.15,meanTemperatureC:-200 },
  Pluto: { meanRadiusKm:1188.3,massKg:1.30246e22,meanDensityKgM3:1853,siderealRotationDays:-6.3872,orbitalPeriodDays:90560,orbitalPeriodYears:247.92065,axialTiltDeg:119.6,equatorialGravityMS2:.62,meanTemperatureC:-225,physicalNotes:"Dwarf planet; rotation is retrograde." },
  Ceres: { meanRadiusKm:469.7,massKg:9.38416e20,meanDensityKgM3:2162,siderealRotationDays:.37809042,orbitalPeriodDays:1682,orbitalPeriodYears:4.61,axialTiltDeg:4,equatorialGravityMS2:.27,physicalNotes:"Dwarf planet; radius is equivalent-volume mean radius." },
  Moon: { meanRadiusKm:1737.4,massKg:7.342e22,meanDensityKgM3:3344,siderealRotationDays:27.321661,orbitalPeriodDays:27.321661,axialTiltDeg:6.68,equatorialGravityMS2:1.62,meanTemperatureC:-20,physicalNotes:"Tidally locked to Earth; rotation and sidereal orbital periods are nearly equal." },
  Phobos: { meanRadiusKm:11.1,massKg:1.0659e16,meanDensityKgM3:1876,siderealRotationDays:.31891,orbitalPeriodDays:.31891,physicalNotes:"Irregular body; mean radius only, not a spherical surface radius." },
  Deimos: { meanRadiusKm:6.2,massKg:1.4762e15,meanDensityKgM3:1471,siderealRotationDays:1.26244,orbitalPeriodDays:1.26244,physicalNotes:"Irregular body; mean radius only, not a spherical surface radius." },
  Io: { meanRadiusKm:1821.6,massKg:8.9319e22,meanDensityKgM3:3528,siderealRotationDays:1.769137786,orbitalPeriodDays:1.769137786 },
  Europa: { meanRadiusKm:1560.8,massKg:4.7998e22,meanDensityKgM3:3013,siderealRotationDays:3.551181,orbitalPeriodDays:3.551181 },
  Ganymede: { meanRadiusKm:2634.1,massKg:1.4819e23,meanDensityKgM3:1942,siderealRotationDays:7.154553,orbitalPeriodDays:7.154553 },
  Callisto: { meanRadiusKm:2410.3,massKg:1.0759e23,meanDensityKgM3:1834,siderealRotationDays:16.689018,orbitalPeriodDays:16.689018 },
  Mimas: { meanRadiusKm:198.2,massKg:3.7493e19,meanDensityKgM3:1150,siderealRotationDays:.9424218,orbitalPeriodDays:.9424218 },
  Enceladus: { meanRadiusKm:252.1,massKg:1.08022e20,meanDensityKgM3:1609,siderealRotationDays:1.370218,orbitalPeriodDays:1.370218 },
  Titan: { meanRadiusKm:2574.7,massKg:1.3452e23,meanDensityKgM3:1880,siderealRotationDays:15.945421,orbitalPeriodDays:15.945421 },
  Rhea: { meanRadiusKm:763.8,massKg:2.3065e21,meanDensityKgM3:1236,siderealRotationDays:4.518212,orbitalPeriodDays:4.518212 },
  Titania: { meanRadiusKm:788.9,massKg:3.527e21,meanDensityKgM3:1711,siderealRotationDays:8.705872,orbitalPeriodDays:8.705872 },
  Oberon: { meanRadiusKm:761.4,massKg:3.014e21,meanDensityKgM3:1630,siderealRotationDays:13.463239,orbitalPeriodDays:13.463239 },
  Triton: { meanRadiusKm:1353.4,massKg:2.14e22,meanDensityKgM3:2061,siderealRotationDays:-5.876854,orbitalPeriodDays:5.876854,physicalNotes:"Retrograde orbit; synchronous rotation period magnitude matches orbit period." },
  Charon: { meanRadiusKm:606,massKg:1.586e21,meanDensityKgM3:1702,siderealRotationDays:6.3872,orbitalPeriodDays:6.3872,physicalNotes:"Pluto–Charon are a binary dwarf-planet system orbiting a shared barycenter; current scene is a simplified parent-child model." }
};
