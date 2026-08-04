const response = await client.request({
  method: "POST",
  path: "/orders",
  headers: { "content-type": "application/json", "idempotency-key": "REQ-1001" },
  body: JSON.stringify({ customerId: "CUST-001", sku: "SKU-100", quantity: 1 })
});

assert.equal(response.status, 201);
assert.deepEqual(Object.keys(response.json).sort(), [
  "createdAt", "id", "status"
]);
