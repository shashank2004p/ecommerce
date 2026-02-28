# SP Sell – Electronics E-commerce Frontend

Production-ready frontend for an electronics store (powerbanks, pendrives, headphones, mobile & computer accessories). Built with **Vite**, **React**, **React Router v6**, **Axios**, **Tailwind CSS**, and **Context API**.

## Stack

- **Vite** – Build tool
- **React 19** – UI
- **React Router v6** – Routing
- **Axios** – HTTP client
- **Tailwind CSS** – Styling (mobile-first)
- **Context API** – Cart & Auth (no Redux)

## Setup

```bash
npm install
cp .env.example .env   # optional: set VITE_API_BASE_URL
npm run dev
```

- **Dev:** `http://localhost:5173`
- **Build:** `npm run build`
- **Preview build:** `npm run preview`

## Environment

| Variable | Description |
|----------|-------------|
| `VITE_API_BASE_URL` | Backend API base URL (e.g. `http://localhost:3000/api`) |

## Folder Structure

```
src/
├── components/     # Reusable UI (Header, Footer, ProductCard, Button, Card, TrustBadges)
├── pages/         # Route pages (Home, PLP, PDP, Cart, Checkout, Auth, Orders, Profile)
├── layouts/       # MainLayout, AuthLayout
├── hooks/         # useProducts, useProduct, useOrders, useOrder
├── context/       # CartContext, AuthContext
├── services/      # api.js (Axios instance + auth, products, orders)
├── utils/         # constants, format (price, date)
├── assets/
├── App.jsx
└── main.jsx
```

## Pages & Features

1. **Home** – Hero, categories, best selling, offers, trust badges  
2. **Product Listing** – Grid, filters (price, category, brand), sort  
3. **Product Detail** – Gallery, price, discount, add to cart, buy now, description, specs  
4. **Cart** – List, quantity, remove, summary, proceed to checkout  
5. **Checkout** – Address form, order summary, place order (online payment)  
6. **Login / Register** – Auth forms  
7. **My Orders** – Order list (protected)  
8. **Order Detail** – Single order (protected)  
9. **Profile** – View/edit name, email (protected)  

## API Integration

- **Base URL:** `import.meta.env.VITE_API_BASE_URL`
- **Auth:** Token in `Authorization: Bearer <token>`; 401 clears token and emits `auth:logout`.
- **Endpoints (placeholders):**
  - `POST /auth/login`, `POST /auth/register`, `GET/PATCH /auth/profile`
  - `GET /products`, `GET /products/:id`, `GET /products/categories`, `GET /products/brands`
  - `GET /orders`, `GET /orders/:id`, `POST /orders`

When the API is unavailable, product and order hooks fall back to dummy data so the UI is still usable.

## License

Private / project use.
