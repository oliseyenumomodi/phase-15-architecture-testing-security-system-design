import test from "node:test";
import assert from "node:assert/strict";

import { createRuntime } from "../../src/composition.js";

test("create-order response preserves the public contract", async () => {
  const runtime = createRuntime();
  const result = await runtime.router({
    method: "POST",
    path: "/orders",
    headers: {
      "x-customer-id": "CUST-001",
      "x-permissions": "orders:create,orders:read",
      "idempotency-key": "REQ-CONTRACT-1001",
    },
    body: { sku: "SKU-100", quantity: 1 },
  });

  assert.equal(result.status, 201);
  assert.deepEqual(Object.keys(result.body).sort(), [
    "createdAt",
    "id",
    "notificationPending",
    "replayed",
    "status",
    "traceId",
  ]);
  assert.match(result.body.id, /^ORD-[0-9]{6}$/);
  assert.match(result.body.traceId, /^TRC-[0-9]{8}$/);
});
