export class InMemoryOrderRepository {
  constructor(seed = []) {
    this.records = new Map(seed.map((order) => [order.id, order]));
  }

  save(order) {
    if (this.records.has(order.id)) {
      throw new Error("Order ID already exists.");
    }
    this.records.set(order.id, order);
  }

  findById(id) {
    return this.records.get(id) ?? null;
  }

  list() {
    return [...this.records.values()];
  }
}
