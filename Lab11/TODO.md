# Lab 11: React e-commerce store

The storefront uses React components and state, with the NestJS/PostgreSQL API retained from Lab 10.

## Implemented

- React components render the navigation, hero, product catalog, cart, review list, and review form.
- Product catalog requests data from `GET /api/products`.
- Cart contents and review submissions use React state; cart contents persist in browser storage.

## Run locally

Install dependencies from this folder:

```powershell
npm install
```

Configure `.env` with the PostgreSQL connection. Run the NestJS API and React development server in separate terminals:

```powershell
npm start
```

```powershell
npm run dev
```

Open the Vite URL shown in the terminal. `npm run build` builds both the NestJS backend and React storefront.
