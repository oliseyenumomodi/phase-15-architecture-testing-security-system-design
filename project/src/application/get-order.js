import { NotFoundError } from "../domain/errors.js";
import { requirePermission, requireOwnership } from "./authorization.js";

export class GetOrder {
  constructor({ orders, audit }) {
    this.orders = orders;
    this.audit = audit;
  }

  execute(orderId, actor) {
    requirePermission(actor, "orders:read");
    const order = this.orders.findById(orderId);
    if (!order) {
      throw new NotFoundError();
    }
    requireOwnership(actor, order.customerId);
    this.audit.record({
      event: "order.read",
      actorId: actor.customerId,
      orderId,
    });
    return order;
  }
}
