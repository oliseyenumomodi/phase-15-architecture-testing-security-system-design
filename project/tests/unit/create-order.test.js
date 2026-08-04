import test from "node:test";
import assert from "node:assert/strict";

import { createRuntime } from "../../src/composition.js";

const actor = {
  customerId: "CUST-001",
  permissions: ["orders:create", "orders:read"],
};

test("create order reserves stock, records audit and sends notification", async () => {
  const runtime = createRuntime({
    stock: { "SKU-100": 3 },
    fixedTime: "2026-08-01T08:00:00.000Z",
  });
  const response = await runtime.router({
    method: "POST",
    path: "/orders",
    headers: {
      "x-customer-id": actor.customerId,
      "x-permissions": actor.permissions.join(","),
      "idempotency-key": "REQ-UNIT-1001",
    },
    body: { sku: "SKU-100", quantity: 2 },
  });
  assert.equal(response.status, 201);
  assert.equal(runtime.inventory.available("SKU-100"), 1);
  assert.equal(runtime.rawNotifier.messages.length, 1);
  assert.equal(runtime.audit.events.at(-1).event, "order.created");
});

test("idempotent replay does not reserve stock twice", async () => {
  const runtime = createRuntime({ stock: { "SKU-100": 3 } });
  const request = {
    method: "POST",
    path: "/orders",
    headers: {
      "x-customer-id": "CUST-001",
      "x-permissions": "orders:create,orders:read",
      "idempotency-key": "REQ-UNIT-1002",
    },
    body: { sku: "SKU-100", quantity: 2 },
  };
  const first = await runtime.router(request);
  const second = await runtime.router(request);
  assert.equal(first.status, 201);
  assert.equal(second.status, 200);
  assert.equal(second.body.replayed, true);
  assert.equal(runtime.inventory.available("SKU-100"), 1);
  assert.equal(runtime.orders.list().length, 1);
});

test("notification failure produces a safe degraded result", async () => {
  const runtime = createRuntime({
    stock: { "SKU-100": 3 },
    failNotifications: true,
  });
  const response = await runtime.router({
    method: "POST",
    path: "/orders",
    headers: {
      "x-customer-id": "CUST-001",
      "x-permissions": "orders:create",
      "idempotency-key": "REQ-UNIT-1003",
    },
    body: { sku: "SKU-100", quantity: 1 },
  });
  assert.equal(response.status, 201);
  assert.equal(response.body.notificationPending, true);
  assert.equal(runtime.breaker.state, "closed");
});
