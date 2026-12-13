# Lab 10: NestJS and PostgreSQL implementation plan

All work in this plan applies only to `Lab10/Ecommerce`. The original `Lab3/Ecommerce` project is kept unchanged.

## Set up now

- Add a NestJS server so the static storefront can communicate with PostgreSQL through an API.
- Define PostgreSQL tables for users, products, cart items, orders, order items, and reviews.
- Seed the six sample storefront products.
- Add database initialization, a connection health endpoint, and product list/create API endpoints.
- Create `.env` from `.env.example` and set `DATABASE_URL` for the local PostgreSQL database before running the setup.

## Waiting list for tomorrow

1. Connect the home page product cards to `GET /api/products`.
2. Connect the add-product form to `POST /api/products` and show validation/API errors in the page.
3. Implement signup/login using the `users` table and hashed passwords.
4. Persist cart changes using `cart_items`.
5. Submit checkout as an order with order items, update stock, and clear the cart.
6. Save and display reviews using the `reviews` table.
7. Test the complete flow with a local PostgreSQL database and fix any issues.

## Local commands

From this folder, install dependencies:

```sh
npm install
```

In PostgreSQL, create the database:

```sql
CREATE DATABASE shopora_lab10;
```

In PowerShell, copy `.env.example` to `.env` and replace `replace_me` with your local PostgreSQL password. Keep `.env` private; it is ignored by Git. Then initialize the database and start the app:

```powershell
Copy-Item .env.example .env
npm run db:init
npm start
```

The health endpoint is `http://localhost:3000/api/health`; product endpoints are `GET /api/products` and `POST /api/products`.
