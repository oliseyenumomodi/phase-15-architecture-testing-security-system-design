# ADR-002: Require Idempotency for Order Creation

Status: Accepted

## Context
Clients and gateways may repeat requests after timeout.

## Decision
Require an idempotency key scoped to authenticated customer identity and store
the original result.

## Consequences
Prevents duplicate stock reservation; requires retention and collision policy.

## Review trigger
Distributed storage or multi-region active-active deployment.
