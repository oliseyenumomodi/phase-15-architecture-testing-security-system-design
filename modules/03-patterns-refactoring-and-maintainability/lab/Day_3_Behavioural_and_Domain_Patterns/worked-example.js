const transition = order.approve(actor);

assert.deepEqual(transition.events, [
  { type: "OrderApproved", orderId: order.id }
]);

await eventPublisher.publish(transition.events);
