# Restaurant App: REST API and Authentication Context

## Project context

This repository contains a Next.js 16 App Router frontend in `frontend/`.

Current state:

- Product data is hard-coded in `frontend/data.ts`.
- The login page at `frontend/app/login/page.tsx` is only a visual form.
- The cart and orders pages contain placeholder data and are not connected to a backend.
- There is no database, API layer, session handling, password hashing, or authorization yet.
- The existing login buttons for Google and Facebook are visual only. Do not implement social login in the first version.

## Goal

Implement a production-minded first version of a REST API and email/password authentication for the restaurant application. Keep the existing UI and visual design unless a change is required to connect it to the API.

The implementation should run inside the existing Next.js project using App Router Route Handlers. The API must be server-side code and must never expose password hashes or secrets to the browser.

## Recommended stack

Use these libraries unless the project already has an equivalent:

- Prisma for database access and migrations.
- PostgreSQL for the database.
- `bcryptjs` for password hashing and verification.
- `zod` for request validation.
- `jose` for signing and verifying short-lived JWT session tokens.

Install dependencies from `frontend/` and add matching TypeScript types where needed.

Required environment variables in `frontend/.env.local`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/restaurant"
AUTH_SECRET="replace-with-a-long-random-secret"
```

Never commit `.env.local`, database credentials, or `AUTH_SECRET`.

## Authentication design

Use an HTTP-only, secure session cookie rather than storing a token in `localStorage`.

- Cookie name: `restaurant_session`.
- Cookie value: a signed JWT containing only the user ID and email.
- Expiration: 7 days.
- `httpOnly: true`.
- `sameSite: "lax"`.
- `secure: true` in production and `false` for local HTTP development.
- Cookie `path: "/"`.
- Passwords must be hashed with bcrypt before storage.
- Never return `passwordHash` from any API response.
- Login and registration errors must not reveal whether an email exists.
- Protected routes must return `401 Unauthorized` when there is no valid session.

Create small server utilities, for example:

- `lib/db.ts`: one reusable Prisma client.
- `lib/auth.ts`: password hashing, password verification, JWT creation, cookie creation, and `getCurrentUser()`.
- `lib/validation.ts`: shared Zod schemas.

Do not import server-only authentication or database code into client components.

## Database models

Create a Prisma schema with at least these models. Use UUID strings or auto-incrementing integers consistently; UUID strings are preferred for public IDs.

### User

- `id`
- `name`
- `email` unique and normalized to lowercase
- `passwordHash`
- `createdAt`
- `updatedAt`
- relation to orders

### Product

- `id`
- `title`
- `description`
- `imageUrl` nullable
- `basePrice` stored as a database decimal or integer cents, not a floating point value
- `category`
- `isAvailable`
- `createdAt`
- `updatedAt`
- relation to order items

### Order

- `id`
- `userId`
- `status`: `PENDING`, `CONFIRMED`, `PREPARING`, `OUT_FOR_DELIVERY`, `DELIVERED`, or `CANCELLED`
- `subtotal`
- `serviceCharge`
- `deliveryCharge`
- `total`
- `createdAt`
- `updatedAt`
- relation to order items

### OrderItem

- `id`
- `orderId`
- `productId`
- `productTitle` snapshot at checkout
- `quantity`
- `unitPrice` snapshot at checkout
- `optionTitle` nullable
- `optionPrice` default 0
- relation to order and product

Money must be calculated on the server. Do not trust totals sent by the browser.

## REST API

All API responses should be JSON. Use a consistent error shape:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request",
    "fields": {
      "email": "Enter a valid email address"
    }
  }
}
```

### Authentication endpoints

#### `POST /api/auth/register`

Request:

```json
{
  "name": "Alex Smith",
  "email": "alex@example.com",
  "password": "at-least-8-characters"
}
```

Behavior:

- Validate with Zod.
- Trim the name and lowercase the email.
- Reject passwords shorter than 8 characters.
- Hash the password with bcrypt.
- Create the user.
- Set `restaurant_session`.
- Return `201` and the safe user object.
- Use a generic conflict message such as `Unable to create account` if the email is already used.

#### `POST /api/auth/login`

Request:

```json
{
  "email": "alex@example.com",
  "password": "at-least-8-characters"
}
```

Behavior:

- Validate and normalize input.
- Verify the password against the stored hash.
- Set `restaurant_session` on success.
- Return `200` and the safe user object.
- Return the same `401` message for an unknown email and an incorrect password.

#### `POST /api/auth/logout`

- Clear `restaurant_session`.
- Return `200` with `{ "success": true }`.
- This endpoint may be called even if the user is already logged out.

#### `GET /api/auth/me`

- Read and verify the session cookie.
- Return `200` and the safe user object when authenticated.
- Return `401` when unauthenticated.

Safe user response:

```json
{
  "user": {
    "id": "user-id",
    "name": "Alex Smith",
    "email": "alex@example.com"
  }
}
```

### Product endpoints

#### `GET /api/products`

Support optional query parameters: `category`, `search`, `available`, `page`, and `limit`.

Return products without internal database details. Use a stable shape such as:

```json
{
  "items": [],
  "page": 1,
  "limit": 20,
  "total": 0
}
```

#### `GET /api/products/:id`

Return one available product or `404` when it does not exist.

### Order endpoints

All order endpoints require authentication.

#### `POST /api/orders`

Request:

```json
{
  "items": [
    {
      "productId": "product-id",
      "quantity": 2,
      "optionTitle": "Large"
    }
  ]
}
```

Behavior:

- Validate item IDs, quantities, and option values.
- Load prices from the database.
- Reject unavailable products.
- Calculate subtotal, service charge, delivery charge, and total on the server.
- Create the order and order items in one database transaction.
- Return `201` with the complete created order.

#### `GET /api/orders`

Return only the authenticated user's orders, newest first. Support optional `page` and `limit` parameters.

#### `GET /api/orders/:id`

Return one order only when it belongs to the authenticated user. Return `404` rather than leaking whether another user's order exists.

## Frontend integration

After the API works, connect the existing pages in this order:

1. Convert `frontend/app/login/page.tsx` into a client form with controlled email and password fields.
2. Submit to `/api/auth/login`, display validation errors, and navigate to `/` after success.
3. Add a registration flow, either on the login page or at `/register`.
4. Add a small client auth hook or provider that calls `/api/auth/me` to load the current user.
5. Replace hard-coded product data with `GET /api/products` where practical.
6. Replace the placeholder cart with client cart state containing product IDs, quantities, and selected options.
7. Submit checkout to `POST /api/orders`; never submit a client-calculated total as authoritative data.
8. Replace the placeholder orders table with `GET /api/orders`.
9. Add logout behavior and update the navigation based on the current session.

Do not make protected pages depend only on client-side checks. The API must enforce ownership and authentication on the server.

## Suggested file structure

```text
frontend/
  app/
    api/
      auth/
        login/route.ts
        logout/route.ts
        me/route.ts
        register/route.ts
      orders/route.ts
      orders/[id]/route.ts
      products/route.ts
      products/[id]/route.ts
    login/page.tsx
  lib/
    auth.ts
    db.ts
    validation.ts
  prisma/
    schema.prisma
    seed.ts
```

Keep route handlers thin. Put validation, authentication, and database operations in reusable server-side modules where that makes the code easier to test.

## Validation and testing requirements

Add tests or an equivalent repeatable verification for these cases:

- A valid user can register and receives a session cookie.
- Duplicate registration does not create a second user.
- A valid user can log in.
- An invalid password returns `401` without revealing account existence.
- Logout clears the session.
- `/api/auth/me` rejects missing or invalid cookies.
- A user cannot read another user's order.
- Order totals are calculated from database prices, not request totals.
- Invalid quantities and unavailable products are rejected.
- Product listing and product detail return the expected JSON shape.

Run these commands from `frontend/` during development:

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run lint
npm run build
```

## Definition of done

The work is complete when:

- A fresh developer can configure the database and start the app from the documented steps.
- Registration, login, logout, and current-user lookup work with an HTTP-only cookie.
- Password hashes and secrets never appear in API responses or client bundles.
- Products can be read through the REST API.
- Authenticated users can create orders and list only their own orders.
- Server-side price calculation prevents client-side total tampering.
- The login, cart, checkout, and orders UI use the API instead of placeholder behavior.
- `npm run lint` and `npm run build` pass.

## Implementation boundaries

Do not add payment processing, social login, admin dashboards, password reset emails, or delivery provider integrations in this first milestone. Design the models so those features can be added later, but keep the initial implementation focused on reliable email/password authentication and restaurant ordering.