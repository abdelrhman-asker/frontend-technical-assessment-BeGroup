# Task 2 — E-commerce Store

## Overview

A responsive e-commerce store powered by DummyJSON, using the SHOP.CO Figma
template as its visual reference and adapting its content to general products.

## Technologies

- Next.js 16 App Router, React, and TypeScript.
- Tailwind CSS, Lucide React, and Sonner.
- React Context API, useReducer, and LocalStorage.
- Native Fetch API.

## Features

- Product catalog with eight products per page.
- Live search with a 400ms debounce and autocomplete suggestions.
- Category filtering, price filtering with a 500ms debounce, and product sorting.
- Dynamic product details with an interactive image gallery, ratings, and pricing.
- Shopping cart with inline quantity controls and stock-aware quantity limits.
- Persistent cart, reactive header quantity count, and toast notifications.
- Loading, error, empty, and product-not-found states.
- Responsive layouts with local Inter and Archivo Black fonts.

## Implementation Approach

- Server Components fetch and render product data; Client Components handle interactions.
- A centralized typed API layer validates responses and handles HTTP errors, including 429.
- Next.js caches product requests with five-minute time-based revalidation.
- Search, filtering, sorting, and pagination use URL parameters and shared utilities.
- React Context and a pure useReducer manage cart items and quantity changes.
- Validated LocalStorage data restores the cart before changes are persisted.
- Reusable components and price utilities keep product and cart behavior consistent.

## API Endpoints

Requests use the configured DummyJSON base URL:

- `GET /products?limit=0`
- `GET /products/{id}`

## Running Locally

Use Node.js 20.9 or later and npm. From the repository root:

```bash
cd task-2
npm install
```

Copy `.env.example` to `.env` in `task-2` and confirm it contains:

```dotenv
API_BASE_URL=https://dummyjson.com
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other checks: `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
After building, run `npm start` to serve the production application locally.
