export class SequentialIdFactory {
  constructor(start = 100000) {
    this.current = start;
  }

  nextOrderId() {
    this.current += 1;
    return `ORD-${String(this.current).padStart(6, "0")}`;
  }
}
