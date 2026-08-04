import { createOrderEntity, parseCreateOrderCommand } from "../domain/order.js";
import { requirePermission } from "./authorization.js";

export class CreateOrder {
  constructor({
    orders,
    inventory,
    notifier,
    clock,
    idFactory,
    idempotency,
    audit,
  }) {
    this.orders = orders;
    this.inventory = inventory;
    this.notifier = notifier;
    this.clock = clock;
    this.idFactory = idFactory;
    this.idempotency = idempotency;
    this.audit = audit;
  }

  async execute(rawCommand, actor, idempotencyKey) {
    requirePermission(actor, "orders:create");
    if (typeof idempotencyKey !== "string" || !/^REQ-[A-Z0-9-]{4,40}$/.test(idempotencyKey)) {
      throw new TypeError("A valid idempotency key is required.");
    }

    const existing = this.idempotency.get(idempotencyKey, actor.customerId);
    if (existing) {
      this.audit.record({
        event: "order.create.replayed",
        actorId: actor.customerId,
        orderId: existing.id,
      });
      return { order: existing, replayed: true };
    }

    const command = parseCreateOrderCommand(rawCommand);
    this.inventory.reserve(command.sku, command.quantity);

    let notificationPending = false;
    let order = createOrderEntity({
      id: this.idFactory.nextOrderId(),
      customerId: actor.customerId,
      sku: command.sku,
      quantity: command.quantity,
      createdAt: this.clock.now(),
      notificationPending: false,
    });

    try {
      await this.notifier.sendOrderCreated(order);
    } catch {
      notificationPending = true;
      order = createOrderEntity({ ...order, notificationPending: true });
    }

    this.orders.save(order);
    this.idempotency.put(idempotencyKey, actor.customerId, order);
    this.audit.record({
      event: "order.created",
      actorId: actor.customerId,
      orderId: order.id,
      notificationPending,
    });
    return { order, replayed: false };
  }
}
