import test from "node:test";
import assert from "node:assert/strict";

import { createRuntime } from "../../src/composition.js";

async function withServer(run) {
  const runtime = createRuntime({ stock: { "SKU-100": 20 } });
  await new Promise((resolve) => runtime.server.listen(0, "127.0.0.1", resolve));
  const address = runtime.server.address();
  try {
    await run(`http://127.0.0.1:${address.port}`, runtime);
  } finally {
    await new Promise((resolve) => runtime.server.close(resolve));
  }
}

test("HTTP create and owned read workflow", async () => {
  await withServer(async (baseUrl) => {
    const create = await fetch(`${baseUrl}/orders`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-customer-id": "CUST-001",
        "x-permissions": "orders:create,orders:read",
        "idempotency-key": "REQ-HTTP-1001",
      },
      body: JSON.stringify({ sku: "SKU-100", quantity: 2 }),
    });
    assert.equal(create.status, 201);
    const created = await create.json();

    const read = await fetch(`${baseUrl}/orders/${created.id}`, {
      headers: {
        "x-customer-id": "CUST-001",
        "x-permissions": "orders:read",
      },
    });
    assert.equal(read.status, 200);
    const order = await read.json();
    assert.equal(order.customerId, "CUST-001");
  });
});
