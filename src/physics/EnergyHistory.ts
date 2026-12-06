export interface EnergySample { timeYears: number; energy: number; }
export class EnergyHistory {
  private samples: EnergySample[] = [];
  constructor(private readonly maxSamples = 10_000) {
    if (!Number.isInteger(maxSamples) || maxSamples < 2) throw new Error("maxSamples must be an integer >= 2.");
  }
  add(timeYears: number, energy: number): void {
    if (![timeYears,energy].every(Number.isFinite)) throw new Error("Energy sample values must be finite.");
    this.samples.push({timeYears,energy});
    if (this.samples.length > this.maxSamples) this.samples.splice(0,this.samples.length-this.maxSamples);
  }
  getAll(): EnergySample[] { return this.samples.map(s => ({...s})); }
  clear(): void { this.samples = []; }
  get latest(): EnergySample | undefined { const s=this.samples[this.samples.length-1]; return s ? {...s} : undefined; }
}
