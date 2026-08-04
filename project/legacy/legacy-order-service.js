// Deliberately problematic training code. Do not use as a production design.
const orders = [];
const stock = { "SKU-100": 10, "SKU-200": 4 };

export async function legacyCreateOrder(request) {
  // Problems intentionally retained:
  // - trusts customerId from the request body;
  // - no idempotency;
  // - global mutable state;
  // - validation, policy, storage and notification mixed together;
  // - negative quantities can increase stock;
  // - internal errors leak to callers;
  const body = request.body;
  stock[body.sku] = stock[body.sku] - body.quantity;
  const order = {
    id: String(orders.length + 1),
    customerId: body.customerId,
    sku: body.sku,
    quantity: body.quantity,
    status: "created",
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  await request.email.send(body.email, `Order ${order.id} created`);
  return order;
}

export function legacyGetOrder(request) {
  // Broken object-level authorization: anyone who knows an ID can read it.
  return orders.find((order) => order.id === request.params.id);
}
