/** NOVA simulation calendar. This is a display calendar, not a cosmological age model. */
export class CosmicClock {
  private elapsedSeconds = 0;
  private running = true;
  private rate = 1;

  get seconds(): number { return this.elapsedSeconds; }
  get isRunning(): boolean { return this.running; }
  get speed(): number { return this.rate; }

  setSpeed(multiplier: number): void {
    if (!Number.isFinite(multiplier) || multiplier < 0 || multiplier > 1e9) {
      throw new Error("Clock speed must be finite and between 0 and 1e9.");
    }
    this.rate = multiplier;
  }

  pause(): void { this.running = false; }
  resume(): void { this.running = true; }
  reset(): void { this.elapsedSeconds = 0; }

  /** Advance by real seconds; scaled simulation time is returned in seconds. */
  update(realDeltaSeconds: number): number {
    if (!Number.isFinite(realDeltaSeconds) || realDeltaSeconds < 0) {
      throw new Error("Real delta must be a non-negative finite number.");
    }
    if (this.running) this.elapsedSeconds += realDeltaSeconds * this.rate;
    return this.elapsedSeconds;
  }

  format(): string {
    const total = Math.floor(this.elapsedSeconds);
    const days = Math.floor(total / 86400);
    const years = Math.floor(days / 365.25);
    const remainingDays = Math.floor(days - years * 365.25);
    const hours = Math.floor((total % 86400) / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    return `T+ ${years}y ${remainingDays}d ${hours.toString().padStart(2,"0")}:${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`;
  }
}
