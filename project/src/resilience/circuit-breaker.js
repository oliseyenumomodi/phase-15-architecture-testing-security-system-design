export class CircuitBreaker {
  constructor({
    action,
    failureThreshold = 3,
    resetAfterMs = 5000,
    clock = () => Date.now(),
  }) {
    this.action = action;
    this.failureThreshold = failureThreshold;
    this.resetAfterMs = resetAfterMs;
    this.clock = clock;
    this.failures = 0;
    this.openedAt = null;
    this.state = "closed";
  }

  async execute(...args) {
    if (this.state === "open") {
      if (this.clock() - this.openedAt < this.resetAfterMs) {
        throw new Error("Circuit is open.");
      }
      this.state = "half-open";
    }

    try {
      const result = await this.action(...args);
      this.failures = 0;
      this.openedAt = null;
      this.state = "closed";
      return result;
    } catch (error) {
      this.failures += 1;
      if (this.failures >= this.failureThreshold) {
        this.state = "open";
        this.openedAt = this.clock();
      }
      throw error;
    }
  }
}
