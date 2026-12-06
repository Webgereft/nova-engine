export interface EngineModule {
  update(deltaSeconds: number, elapsedSeconds: number): void;
  dispose?(): void;
}

/** Small lifecycle wrapper around requestAnimationFrame. */
export class Engine {
  private modules: EngineModule[] = [];
  private frameId = 0;
  private running = false;
  private previousTime = 0;
  private elapsed = 0;
  private readonly maxDelta = 0.05;

  add(module: EngineModule): void { this.modules.push(module); }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.previousTime = performance.now();
    this.frameId = requestAnimationFrame(this.tick);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.frameId);
  }

  private tick = (now: number): void => {
    if (!this.running) return;
    const delta = Math.min(Math.max(0, (now - this.previousTime) / 1000), this.maxDelta);
    this.previousTime = now;
    this.elapsed += delta;
    for (const module of this.modules) module.update(delta, this.elapsed);
    this.frameId = requestAnimationFrame(this.tick);
  };

  dispose(): void {
    this.stop();
    for (const module of [...this.modules].reverse()) module.dispose?.();
    this.modules = [];
  }
}