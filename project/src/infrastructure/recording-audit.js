export class RecordingAudit {
  constructor() {
    this.events = [];
  }

  record(event) {
    this.events.push(Object.freeze({
      ...event,
      recordedAt: new Date().toISOString(),
    }));
  }
}
