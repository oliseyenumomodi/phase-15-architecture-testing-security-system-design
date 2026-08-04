export class TraceFactory {
  constructor(start = 0) {
    this.value = start;
  }

  nextTraceId() {
    this.value += 1;
    return `TRC-${String(this.value).padStart(8, "0")}`;
  }
}
