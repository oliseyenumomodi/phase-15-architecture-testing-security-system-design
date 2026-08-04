# Supply-Chain Review

The executable reference has no external runtime or test dependencies. It uses
the installed Node.js runtime and repository source. This reduces dependency
surface but does not remove trust requirements for Node.js, the operating
system, source control, CI workers or release storage.

Release verification records SHA-256 for every file. A production programme
should add approved runtime images, signed provenance, protected CI identities,
dependency and image scanning and a verified rollback artifact.
