# Code-Smell Assessment

The legacy module mixes validation, authorization, persistence, inventory,
identifier creation, clock access and notification. It uses global mutable
state, trusts customer ownership from the request body, leaks internal errors,
has no idempotency and permits negative quantity to increase stock.

Priority was determined by security, financial consequence and change risk.
