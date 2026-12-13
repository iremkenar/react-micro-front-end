# React Micro Frontend

The simplest React micro frontend example: a host on port 3000 loads a `Header` component from a remote on port 5001 at runtime, using Vite and Module Federation.

## Run

```bash
npm --prefix remote install
npm --prefix host install
npm --prefix remote run start
npm --prefix host run start
```

Start the remote first, then the host (in a second terminal), and open http://localhost:3000.

## How it was built

Built with Claude Code and the aiFactory plugin. Commands used:

- `/factory:initialize`
- `/factory:lean` (remote, then host)
- `/factory:review`
- `/factory:security`
