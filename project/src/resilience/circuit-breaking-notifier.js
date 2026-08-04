export class CircuitBreakingNotifier {
  constructor(breaker) {
    this.breaker = breaker;
  }

  sendOrderCreated(order) {
    return this.breaker.execute(order);
  }
}
