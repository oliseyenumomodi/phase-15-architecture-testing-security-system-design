test("cannot reserve more stock than is available", () => {
  const inventory = new InMemoryInventory({ "SKU-100": 2 });
  const service = new ReservationService(inventory);

  assert.throws(
    () => service.reserve({ sku: "SKU-100", quantity: 3 }),
    { name: "InsufficientStockError" }
  );

  assert.equal(inventory.available("SKU-100"), 2);
});
