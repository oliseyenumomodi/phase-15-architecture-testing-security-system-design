export class SystemClock {
  now() {
    return new Date().toISOString();
  }
}

export class FixedClock {
  constructor(value = "2026-08-01T08:00:00.000Z") {
    this.value = value;
  }

  now() {
    return this.value;
  }
}
