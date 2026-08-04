# Public API Contract

## POST /orders
Required headers:
- `x-customer-id`
- `x-permissions`
- `idempotency-key`

Request:
```json
{"sku":"SKU-100","quantity":1}
```

Created response: HTTP 201  
Replay response: HTTP 200

Response fields:
`id`, `status`, `createdAt`, `notificationPending`, `replayed`, `traceId`.

## GET /orders/{orderId}
Requires `orders:read` and authenticated ownership.

## Error contract
Errors contain `error`, `message` and `traceId` where a trace has been created.
Internal implementation details and sensitive values are never returned.
