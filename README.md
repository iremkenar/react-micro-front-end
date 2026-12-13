# React Micro Frontend

A simple React micro frontend example with three apps built with Vite and Module Federation:

- `host/` (port 3000) loads components from the two remotes at runtime.
- `remote/` (port 5001) exposes `Header`, which shows the cart count.
- `products/` (port 5002) exposes `ProductList`, with an "Add to cart" button per product.

`products/` also exposes `PromoBanner`, a plain `<promo-banner>` Web Component with an open Shadow DOM that the host renders above the product list.

Header and ProductList communicate only through the window `cart:add` CustomEvent (detail `{ id }`); they share no code or store.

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
- `/factory:lean` (remote, then host)
- `/factory:review`
- `/factory:security`
