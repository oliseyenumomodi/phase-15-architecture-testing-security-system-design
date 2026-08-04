import { InsufficientStockError } from "../domain/errors.js";

export class InMemoryInventory {
  constructor(stock = {}) {
    this.stock = new Map(Object.entries(stock));
  }

  reserve(sku, quantity) {
    const available = this.available(sku);
    if (available < quantity) {
      throw new InsufficientStockError(sku, quantity, available);
    }
    this.stock.set(sku, available - quantity);
  }

  available(sku) {
    return Number(this.stock.get(sku) ?? 0);
  }
}
