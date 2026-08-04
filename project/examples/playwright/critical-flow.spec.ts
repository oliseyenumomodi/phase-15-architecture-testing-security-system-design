import { test, expect } from "@playwright/test";

test("customer creates and reads an owned order", async ({ request }) => {
  const created = await request.post("/orders", {
    headers: {
      "x-customer-id": "CUST-001",
      "x-permissions": "orders:create,orders:read",
      "idempotency-key": "REQ-PW-1001"
    },
    data: { sku: "SKU-100", quantity: 1 }
  });
  expect(created.status()).toBe(201);
  const body = await created.json();
  const read = await request.get(`/orders/${body.id}`, {
    headers: {
      "x-customer-id": "CUST-001",
      "x-permissions": "orders:read"
    }
  });
  expect(read.status()).toBe(200);
});
