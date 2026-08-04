# ADR-003: Degrade Notification Instead of Rolling Back Order

Status: Accepted

## Context
Notification failure should not lose an otherwise valid committed order.

## Decision
Create the order, record `notificationPending`, open the circuit after repeated
failure and retry through an operational process.

## Consequences
Higher availability; requires monitoring and eventual notification handling.
