# React Micro Frontend

A simple React micro frontend example: three independently built apps, composed in the browser at runtime with Vite and Module Federation.

- `host/` (port 3000): the shell. Loads components from the two remotes at runtime.
- `remote/` (port 5001): the cart domain. Exposes `Header`, which shows the cart count.
- `products/` (port 5002): the catalog domain. Exposes `ProductList` and the `<promo-banner>` Web Component.

## What it shows

- **Micro frontend architecture:** a host and two remotes, each with its own build, dev server and port.
- **Domain boundaries:** catalog (`products/`) and cart (`remote/`) are separate apps that share no code.
- **Composition:** Module Federation (`exposes` / `remotes`), chosen over Single-SPA for a lighter setup.
- **Web Components & Shadow DOM:** `<promo-banner>` is a plain Custom Element; its styles stay inside its Shadow DOM.
- **Inter-module communication:** `ProductList` dispatches a `cart:add` CustomEvent on `window`; `Header` listens.
- **State management:** each domain owns its state (the cart count lives in `Header`); apps share events, not a store.
- **Performance:** remotes are lazy-loaded with `React.lazy` + `Suspense`; React is shared as a singleton, so it loads once.
- **CI:** one GitHub Actions workflow per app, triggered only when that app changes, running install, test and build.

## Run

```bash
npm --prefix remote install
npm --prefix products install
npm --prefix host install
npm --prefix remote run start
npm --prefix products run start
npm --prefix host run start
```

Start the remote and products first, then the host (each in its own terminal), and open http://localhost:3000.

## How it was built

Built with Claude Code and the aiFactory plugin. Commands used:

- `/factory:initialize`
- `/factory:lean` (remote, host, products)
- `/factory:unit-test`
- `/factory:build` (Web Component)
- `/factory:review`
- `/factory:security`
