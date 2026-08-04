import test from "node:test";
import assert from "node:assert/strict";

import { createOrderEntity, parseCreateOrderCommand } from "../../src/domain/order.js";
import { ValidationError } from "../../src/domain/errors.js";

test("order entity enforces identifiers and quantity", () => {
  const order = createOrderEntity({
    id: "ORD-100001",
    customerId: "CUST-001",
    sku: "SKU-100",
    quantity: 2,
    createdAt: "2026-08-01T08:00:00.000Z",
  });
  assert.equal(order.quantity, 2);
  assert(Object.isFrozen(order));
});

test("create command rejects negative quantity and unexpected fields", () => {
  assert.throws(
    () => parseCreateOrderCommand({ sku: "SKU-100", quantity: -1 }),
    ValidationError,
  );
  assert.throws(
    () => parseCreateOrderCommand({
      sku: "SKU-100",
      quantity: 1,
      customerId: "CUST-999",
    }),
    /Unexpected field/,
  );
});
