export class InMemoryIdempotencyStore {
  constructor() {
    this.records = new Map();
  }

  key(requestKey, customerId) {
    return `${customerId}:${requestKey}`;
  }

  get(requestKey, customerId) {
    return this.records.get(this.key(requestKey, customerId)) ?? null;
  }

  put(requestKey, customerId, result) {
    this.records.set(this.key(requestKey, customerId), result);
  }
}
