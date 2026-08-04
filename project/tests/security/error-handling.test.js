import test from "node:test";
import assert from "node:assert/strict";

import { createRouter } from "../../src/http/router.js";
import { TraceFactory } from "../../src/infrastructure/trace-factory.js";

test("unexpected internal errors do not leak stack or implementation detail", async () => {
  const router = createRouter({
    createOrder: { execute: async () => { throw new Error("database password=secret"); } },
    getOrder: { execute: () => null },
    traceFactory: new TraceFactory(),
  });
  const response = await router({
    method: "POST",
    path: "/orders",
    headers: {
      "x-customer-id": "CUST-001",
      "x-permissions": "orders:create",
      "idempotency-key": "REQ-ERR-1001",
    },
    body: { sku: "SKU-100", quantity: 1 },
  });
  assert.equal(response.status, 500);
  assert.equal(JSON.stringify(response.body).includes("secret"), false);
  assert.equal(JSON.stringify(response.body).includes("stack"), false);
});
