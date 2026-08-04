# Test Strategy

## Risk basis
Testing follows the Phase 15 quality-risk register.

## Test portfolio
- Unit: domain validation, idempotency and circuit breaker.
- Component: create-order application service with in-memory adapters.
- Integration: real Node HTTP server and fetch client.
- Contract: public response keys and identifier formats.
- Security: object-level authorization, untrusted ownership fields and safe errors.
- Architecture: forbidden dependency checker.
- Performance: local 120-request smoke test at concurrency 12.

## Gates
`npm run quality` must pass before release. Load smoke and manifest generation
must also pass. Any exception requires owner, expiry and compensating control.

## Limitations
The reference uses in-memory storage and local networking. It does not prove
database concurrency, browser behaviour, distributed capacity or production
security.
