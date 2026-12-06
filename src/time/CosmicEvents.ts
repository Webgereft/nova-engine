export interface CosmicEvent {
  id: string;
  label: string;
  /** Approximate elapsed simulation days from this demo's epoch. */
  day: number;
  description: string;
}
export const COSMIC_EVENTS: CosmicEvent[] = [
  { id: "epoch", label: "Simulation Epoch", day: 0, description: "The chosen start point for this simulation clock; not the Big Bang." },
  { id: "earth-year", label: "Earth completes one orbit", day: 365.25, description: "A simplified calendar marker for one Julian year." },
  { id: "jupiter-year", label: "Jupiter orbital period", day: 4332.59, description: "Approximate orbital period of Jupiter around the Sun." },
  { id: "saturn-year", label: "Saturn orbital period", day: 10759.2, description: "Approximate orbital period of Saturn around the Sun." }
];
