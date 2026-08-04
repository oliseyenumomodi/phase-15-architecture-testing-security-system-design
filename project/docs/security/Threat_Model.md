# Threat Model

## Assets
Order ownership, stock state, customer identifiers, audit evidence and release
integrity.

## Actors
Authenticated customer, operations user, service process, notification
provider, build identity and attacker.

## Trust boundaries
Client to HTTP service; HTTP to application; application to adapters;
service to notification provider; source to build; build to deployment.

## Principal abuse cases
- Guess another customer's order identifier.
- Supply a different customer identifier in the body.
- Replay a create request to reserve stock twice.
- Submit negative or excessive quantity.
- Cause provider failures to exhaust resources.
- Modify a release artifact after approval.

## Controls
Authenticated actor scope, permission and ownership checks, strict input
allowlist, idempotency, bounded failure handling, audit events, automated
security tests and SHA-256 release manifest.
