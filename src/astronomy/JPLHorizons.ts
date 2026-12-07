import * as THREE from "three";

/**
 * JPL Horizons vector-state adapter.
 *
 * Positions are returned in AU in the Sun-centered ICRF frame. This service
 * intentionally labels results as fetched ephemerides; it never silently
 * substitutes approximate Kepler elements when the live request fails.
 *
 * JPL API documentation: https://ssd-api.jpl.nasa.gov/doc/horizons.html
 */
export interface HorizonsState {
  target: string;
  epochUTC: string;
  positionAU: THREE.Vector3;
  velocityAUPerDay: THREE.Vector3;
  lightTimeDays: number;
  source: "JPL Horizons";
}

export interface HorizonsQueryOptions {
  target: string;
  /** Horizons numeric/symbolic target ID, e.g. 199 for Mercury. */
  command: string;
  /** ISO date/time; defaults to current UTC instant. */
  epochUTC?: string;
  /** Horizons center; 500@10 is the Sun center. */
  center?: string;
  signal?: AbortSignal;
  /** Same-origin/server proxy endpoint; do not call JPL directly from browser code. */
  proxyUrl: string;
}

const DEFAULT_CENTER = "500@10";

function parseVectorState(responseText: string, target: string, epochUTC: string): HorizonsState {
  const start = responseText.indexOf("$$SOE");
  const end = responseText.indexOf("$$EOE");
  if (start < 0 || end <= start) {
    throw new Error(`JPL Horizons returned no vector data for ${target}.`);
  }

  const lines = responseText.slice(start + 5, end).trim().split(/\r?\n/);
  const line = lines.find((candidate) => candidate.trim().length > 0);
  if (!line) throw new Error(`JPL Horizons vector row is empty for ${target}.`);

  // CSV row: Julian date, calendar date, XYZ, VX/VY/VZ, light-time, range, range-rate.
  const values = line.split(",").map((value) => value.trim());
  const numeric = values.slice(2).map(Number);
  if (numeric.length < 7 || numeric.slice(0, 7).some((value) => !Number.isFinite(value))) {
    throw new Error(`Could not parse JPL Horizons vector row for ${target}.`);
  }

  return {
    target,
    epochUTC,
    positionAU: new THREE.Vector3(numeric[0], numeric[1], numeric[2]),
    velocityAUPerDay: new THREE.Vector3(numeric[3], numeric[4], numeric[5]),
    lightTimeDays: numeric[6],
    source: "JPL Horizons",
  };
}

/** Fetch one state through a server-side proxy which forwards the query to JPL. */
export async function fetchHorizonsState(options: HorizonsQueryOptions): Promise< HorizonsState > {
  if (!options.target.trim() || !options.command.trim()) {
    throw new Error("Horizons target name and command ID are required.");
  }

  const epochUTC = options.epochUTC ?? new Date().toISOString();
  const center = options.center ?? DEFAULT_CENTER;
  // JPL Horizons API is not meant to be embedded directly in public websites.
  // Configure a server-side proxy endpoint and keep the official API keyless upstream.
  const url = new URL(options.proxyUrl, globalThis.location?.origin ?? "https://localhost");
  const params: Record<string, string> = {
    format: "text",
    COMMAND: options.command,
    OBJ_DATA: "NO",
    MAKE_EPHEM: "YES",
    EPHEM_TYPE: "VECTORS",
    CENTER: center,
    START_TIME: epochUTC,
    STOP_TIME: epochUTC,
    STEP_SIZE: "1 d",
    REF_PLANE: "FRAME",
    REF_SYSTEM: "ICRF",
    VEC_TABLE: "2",
    VEC_CORR: "NONE",
    OUT_UNITS: "AU-D",
    CSV_FORMAT: "YES",
  };
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);

  url.searchParams.set("horizonsTarget", options.target);
  const response = await fetch(url.toString(), { signal: options.signal });
  if (!response.ok) {
    throw new Error(`JPL Horizons request failed: HTTP ${response.status}.`);
  }
  const text = await response.text();
  if (text.includes("$$SOF") || text.includes("INPUT ERROR") || text.includes("cannot be found")) {
    throw new Error(`JPL Horizons rejected the request for ${options.target}.`);
  }
  return parseVectorState(text, options.target, epochUTC);
}

/** Well-known Horizons IDs for the eight planets, for convenience in clients. */
export const JPL_PLANET_COMMANDS = {
  Mercury: "199",
  Venus: "299",
  Earth: "399",
  Mars: "499",
  Jupiter: "599",
  Saturn: "699",
  Uranus: "799",
  Neptune: "899",
} as const;

/** Fetch current Sun-centered states for the eight planets. */
export async function fetchCurrentPlanetStates(proxyUrl: string, signal?: AbortSignal): Promise<Map<string, HorizonsState>> {
  const entries = Object.entries(JPL_PLANET_COMMANDS);
  const states = await Promise.all(entries.map(([target, command]) =>
    fetchHorizonsState({ target, command, proxyUrl, signal })
  ));
  return new Map(states.map((state) => [state.target, state]));
}
