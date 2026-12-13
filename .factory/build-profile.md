# Build Profile
<!-- factory-version: 1.8.0 -->

> Build/run config. Read by /factory:build (inline), the developer (builds clean before completing), the unit-tester (runs tests), and the unit-test-engineer (compiles new tests).
> Last updated: 2026-12-13

## Commands
- Build: TBD (host/ and remote/ are each expected to have their own Vite build)
- Test: `npm --prefix remote test`, `npm --prefix host test`
- Clean: TBD
- Lint / format: TBD
- Run locally: start the remote first, then the host: `npm --prefix remote run start` (port 5001), then `npm --prefix host run start` (port 3000)
- Host build: `npm --prefix host run build`

## Variants / Configurations
- TBD

## Outputs
- TBD
