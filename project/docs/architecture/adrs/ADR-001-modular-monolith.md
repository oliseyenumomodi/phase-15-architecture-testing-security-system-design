# ADR-001: Use a Modular Monolith

Status: Accepted

## Context
One team owns the service. Order creation requires strong local consistency
and current load does not justify distributed operational complexity.

## Decision
Keep one deployable process with enforced domain, application, infrastructure
and HTTP boundaries.

## Alternatives
Unstructured layered monolith; microservices.

## Consequences
Simpler deployment and transactions; one scaling unit; future extraction
requires explicit port contracts.

## Fitness function
`scripts/check-boundaries.mjs`.

## Review trigger
Independent team ownership or sustained independent scaling requirement.
