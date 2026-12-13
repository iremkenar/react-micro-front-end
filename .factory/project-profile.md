# Project Profile
<!-- factory-version: 1.8.0 -->

> Shared project facts. Read first by every dev-lane agent.
> Last updated: 2026-12-13

## Overview
- Name: react-micro-front-end
- Type: monorepo (two independent apps in one repository, no root package.json)
- Platforms: web
- Description: The simplest possible React micro frontend example: a host app that loads a remote app at runtime, built with Vite and Module Federation.

## Tech Stack
- Languages: TypeScript
- Frameworks: React 19; Module Federation via @module-federation/vite
- Build system / package manager: Vite; npm
- Test frameworks: Vitest (jsdom, @testing-library/react)

## Structure
- Apps:
  - host -> host/ (web-app, port 3000; consumes the remote)
  - remote -> remote/ (web-app, port 5001; exposes ./Header to the host)
- Modules: none

## Versioning
- File: TBD
- Format: TBD
- Strategy: TBD (single or per-app)
- Keys: TBD

## Working Agreements
- One output language unless the client needs a second — each extra locale writes every BA document again.
- `/factory:initialize` runs at the start, before the first lane: `/factory:plan`, `/factory:integrate`, `/factory:cycle` and `/factory:build` stop without its profiles.
- A shortcut never drops a gate silently: name it with an explicit `--skip-*` flag — a prose request is only mapped to those flags and confirmed first — and the run report lists it under `Skipped gates:` (batch many small tasks with `/factory:cycle`; the gates stay the same).
- A finished lane leaves its artifacts on disk; prefer a new session for the next lane.
- After switching branches or restoring an earlier commit, start a lane only when `git status` is clean and `/factory:doctor` reports no issues.

## Learning History
