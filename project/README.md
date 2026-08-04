# Enterprise Refactoring and Quality Assurance Project

Phase 15 reference implementation for the Software Engineering Academy.

The repository contains a deliberately unsafe legacy module and a refactored
Enterprise Commerce Operations Service built with modern JavaScript and the
stable Node.js test runner. It has no external runtime dependencies.

## Run

```bash
npm run quality
npm run load:smoke
npm run release:verify
```

## Important

All customers, stock, orders and incidents are fictional. The reference service
does not process payments and must not be connected to production data.
