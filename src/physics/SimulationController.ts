/** Time-control wrapper independent from renderer/UI. */
export class SimulationController {
  paused = false;
  timeScale = 1;
  constructor(private readonly stepSimulation: (deltaYears: number) => void) {}
  setTimeScale(scale: number): void {
    if (!Number.isFinite(scale) || scale < 0) throw new Error("Time scale must be finite and non-negative.");
    this.timeScale = scale;
  }
  pause(): void { this.paused = true; }
  resume(): void { this.paused = false; }
  togglePause(): boolean { this.paused = !this.paused; return this.paused; }
  update(realDeltaYears: number): void {
    if (!Number.isFinite(realDeltaYears) || realDeltaYears < 0) throw new Error("Frame delta must be finite and non-negative.");
    if (!this.paused && realDeltaYears > 0 && this.timeScale > 0) this.stepSimulation(realDeltaYears*this.timeScale);
  }
}
