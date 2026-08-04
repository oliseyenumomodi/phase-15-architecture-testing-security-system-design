# Incident Tabletop

## Scenario
A release removes the ownership check from order reads.

## Detection
Security regression fails before release or audit monitoring detects abnormal
cross-account access patterns.

## Containment
Block the affected route, stop deployment and restore the last trusted
artifact.

## Evidence
Preserve release hash, test results, audit events, deployment identity and
timeline.

## Recovery
Restore authorization, rerun the complete quality gate, rotate affected
credentials where required and confirm no further exposure.

## Corrective action
Retain repository- or application-level ownership enforcement and architectural
review so every entry point receives the control.
