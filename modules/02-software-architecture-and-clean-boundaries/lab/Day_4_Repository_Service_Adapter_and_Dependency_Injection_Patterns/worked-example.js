export class CreateOrder {
  constructor({ orders, inventory, notifier, clock }) {
    this.orders = orders;
    this.inventory = inventory;
    this.notifier = notifier;
    this.clock = clock;
  }
}
