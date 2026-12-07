import * as THREE from "three";

/**
 * Low-order heliocentric planetary positions using JPL Solar System Dynamics
 * "Approximate Positions of the Planets", Table 1 (valid 1800–2050).
 * Elements/rates are JPL-published, in J2000 mean ecliptic/equinox frame.
 * This is a documented approximation, not a substitute for Horizons/DE ephemerides.
 * Source: https://ssd.jpl.nasa.gov/planets/approx_pos.html
 */
export interface JPLNominalError { longitudeArcsec: number; latitudeArcsec: number; distance1000Km: number; }\n\nexport interface JPLPlanetaryElements {
  a: number; aRate: number;
  e: number; eRate: number;
  inclinationDeg: number; inclinationRate: number;
  meanLongitudeDeg: number; meanLongitudeRate: number;
  perihelionLongitudeDeg: number; perihelionLongitudeRate: number;
  ascendingNodeDeg: number; ascendingNodeRate: number;
}

const JPL_ELEMENTS: Record<string, JPLPlanetaryElements> = {
  Mercury: { a:.38709927,aRate:.00000037,e:.20563593,eRate:.00001906,inclinationDeg:7.00497902,inclinationRate:-.00594749,meanLongitudeDeg:252.25032350,meanLongitudeRate:149472.67411175,perihelionLongitudeDeg:77.45779628,perihelionLongitudeRate:.16047689,ascendingNodeDeg:48.33076593,ascendingNodeRate:-.12534081 },
  Venus: { a:.72333566,aRate:.00000390,e:.00677672,eRate:-.00004107,inclinationDeg:3.39467605,inclinationRate:-.00078890,meanLongitudeDeg:181.97909950,meanLongitudeRate:58517.81538729,perihelionLongitudeDeg:131.60246718,perihelionLongitudeRate:.00268329,ascendingNodeDeg:76.67984255,ascendingNodeRate:-.27769418 },
  Earth: { a:1.00000261,aRate:.00000562,e:.01671123,eRate:-.00004392,inclinationDeg:-.00001531,inclinationRate:-.01294668,meanLongitudeDeg:100.46457166,meanLongitudeRate:35999.37244981,perihelionLongitudeDeg:102.93768193,perihelionLongitudeRate:.32327364,ascendingNodeDeg:0,ascendingNodeRate:0 },
  Mars: { a:1.52371034,aRate:.00001847,e:.09339410,eRate:.00007882,inclinationDeg:1.84969142,inclinationRate:-.00813131,meanLongitudeDeg:-4.55343205,meanLongitudeRate:19140.30268499,perihelionLongitudeDeg:-23.94362959,perihelionLongitudeRate:.44441088,ascendingNodeDeg:49.55953891,ascendingNodeRate:-.29257343 },
  Jupiter: { a:5.20288700,aRate:-.00011607,e:.04838624,eRate:-.00013253,inclinationDeg:1.30439695,inclinationRate:-.00183714,meanLongitudeDeg:34.39644051,meanLongitudeRate:3034.74612775,perihelionLongitudeDeg:14.72847983,perihelionLongitudeRate:.21252668,ascendingNodeDeg:100.47390909,ascendingNodeRate:.20469106 },
  Saturn: { a:9.53667594,aRate:-.00125060,e:.05386179,eRate:-.00050991,inclinationDeg:2.48599187,inclinationRate:.00193609,meanLongitudeDeg:49.95424423,meanLongitudeRate:1222.49362201,perihelionLongitudeDeg:92.59887831,perihelionLongitudeRate:-.41897216,ascendingNodeDeg:113.66242448,ascendingNodeRate:-.28867794 },
  Uranus: { a:19.18916464,aRate:-.00196176,e:.04725744,eRate:-.00004397,inclinationDeg:.77263783,inclinationRate:-.00242939,meanLongitudeDeg:313.23810451,meanLongitudeRate:428.48202785,perihelionLongitudeDeg:170.95427630,perihelionLongitudeRate:.40805281,ascendingNodeDeg:74.01692503,ascendingNodeRate:.04240589 },
  Neptune: { a:30.06992276,aRate:.00026291,e:.00859048,eRate:.00005105,inclinationDeg:1.77004347,inclinationRate:.00035372,meanLongitudeDeg:-55.12002969,meanLongitudeRate:218.45945325,perihelionLongitudeDeg:44.96476227,perihelionLongitudeRate:-.32241464,ascendingNodeDeg:131.78422574,ascendingNodeRate:-.00508664 }
};

const JPL_NOMINAL_ERRORS: Record<string, JPLNominalError> = { Mercury: {longitudeArcsec:15,latitudeArcsec:1,distance1000Km:1}, Venus: {longitudeArcsec:20,latitudeArcsec:1,distance1000Km:4}, Earth: {longitudeArcsec:20,latitudeArcsec:8,distance1000Km:6}, Mars: {longitudeArcsec:40,latitudeArcsec:2,distance1000Km:25}, Jupiter: {longitudeArcsec:400,latitudeArcsec:10,distance1000Km:600}, Saturn: {longitudeArcsec:600,latitudeArcsec:25,distance1000Km:1500}, Uranus: {longitudeArcsec:50,latitudeArcsec:2,distance1000Km:1000}, Neptune: {longitudeArcsec:10,latitudeArcsec:1,distance1000Km:200} };\n\nexport function jplApproximateNominalError(name: string): JPLNominalError | undefined { return JPL_NOMINAL_ERRORS[name]; }\n\nconst DEG = Math.PI / 180;
const J2000_JD = 2451545.0;
const DAYS_PER_CENTURY = 36525;

export function jplApproximatePosition(name: string, date: Date): THREE.Vector3 | undefined {
  const elements = JPL_ELEMENTS[name];
  if (!elements || !Number.isFinite(date.getTime())) return undefined;
  // Current-era UTC→TT/TDB offset is about 69.184 s. This lightweight model\n  // uses that approximation; for exact historical/future epochs use Horizons.\n  const julianDate = (date.getTime() + 69184) / 86400000 + 2440587.5;
  const T = (julianDate - J2000_JD) / DAYS_PER_CENTURY;
  const a = elements.a + elements.aRate * T;
  const e = elements.e + elements.eRate * T;
  const inclination = (elements.inclinationDeg + elements.inclinationRate * T) * DEG;
  const meanLongitude = (elements.meanLongitudeDeg + elements.meanLongitudeRate * T) * DEG;
  const perihelionLongitude = (elements.perihelionLongitudeDeg + elements.perihelionLongitudeRate * T) * DEG;
  const node = (elements.ascendingNodeDeg + elements.ascendingNodeRate * T) * DEG;
  const argumentPerihelion = perihelionLongitude - node;
  const meanAnomaly = THREE.MathUtils.euclideanModulo(meanLongitude - perihelionLongitude + Math.PI, 2 * Math.PI) - Math.PI;

  // Newton iteration for Kepler's equation, E - e sin(E) = M.
  let E = meanAnomaly;
  for (let i = 0; i < 15; i++) {
    const delta = (E - e * Math.sin(E) - meanAnomaly) / (1 - e * Math.cos(E));
    E -= delta;
    if (Math.abs(delta) < 1e-12) break;
  }
  const xOrbital = a * (Math.cos(E) - e);
  const yOrbital = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const cosW = Math.cos(argumentPerihelion), sinW = Math.sin(argumentPerihelion);
  const cosN = Math.cos(node), sinN = Math.sin(node);
  const cosI = Math.cos(inclination), sinI = Math.sin(inclination);
  const x = (cosW * cosN - sinW * sinN * cosI) * xOrbital +
    (-sinW * cosN - cosW * sinN * cosI) * yOrbital;
  const y = (cosW * sinN + sinW * cosN * cosI) * xOrbital +
    (-sinW * sinN + cosW * cosN * cosI) * yOrbital;
  const z = sinW * sinI * xOrbital + cosW * sinI * yOrbital;
  return new THREE.Vector3(x, y, z);
}

export function jplApproximateSemiMajorAxisAU(name: string): number | undefined {
  return JPL_ELEMENTS[name]?.a;
}

export const JPL_APPROXIMATE_POSITION_VALIDITY = "1800–2050";\n/** Uniform AU-to-scene scale, anchored to Neptune at the scene’s former 51-unit radius. */\nexport const JPL_APPROXIMATE_SCENE_SCALE = 51 / 30.06992276;
