import test from "node:test";
import assert from "node:assert/strict";

import { createRuntime } from "../../src/composition.js";

test("another customer cannot read an order by guessing its ID", async () => {
  const runtime = createRuntime();
  const created = await runtime.router({
    method: "POST",
    path: "/orders",
    headers: {
      "x-customer-id": "CUST-001",
      "x-permissions": "orders:create,orders:read",
      "idempotency-key": "REQ-SEC-1001",
    },
    body: { sku: "SKU-100", quantity: 1 },
  });

  const denied = await runtime.router({
    method: "GET",
    path: `/orders/${created.body.id}`,
    headers: {
      "x-customer-id": "CUST-002",
      "x-permissions": "orders:read",
    },
  });

  assert.equal(denied.status, 403);
  assert.equal(denied.body.error, "forbidden");
  assert.equal(JSON.stringify(denied.body).includes("CUST-001"), false);
});

test("client cannot supply customerId in the order command", async () => {
  const runtime = createRuntime();
  const response = await runtime.router({
    method: "POST",
    path: "/orders",
    headers: {
      "x-customer-id": "CUST-001",
      "x-permissions": "orders:create",
      "idempotency-key": "REQ-SEC-1002",
    },
    body: { sku: "SKU-100", quantity: 1, customerId: "CUST-999" },
  });
  assert.equal(response.status, 400);
  assert.equal(response.body.error, "invalid_request");
});
