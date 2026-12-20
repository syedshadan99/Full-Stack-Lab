# Lab 12: Axios e-commerce store

The storefront uses React and Axios to communicate with the NestJS/PostgreSQL API.

## Implemented

- React components render the navigation, hero, product catalog, cart, review list, and review form.
- Axios loads products from `GET /api/products` and sends new products to `POST /api/products`.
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
