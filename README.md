# Blinkit Drinks Clone

A Blinkit-inspired drinks delivery app built with the MERN stack (MongoDB, Express, React, Node.js). This was built as an internship assignment.

**Author:** Sudheer Yadav

## Features

- Browse drinks by category (soft drinks, juices, water, energy drinks, etc.)
- Search products by name or brand
- Product detail pages with pricing, ratings, stock info
- Shopping cart with add/remove/update (persists in localStorage)
- Checkout flow with delivery address
- Order confirmation page
- Fully responsive (mobile + desktop)
- REST API with pagination, filtering, sorting

## Tech Stack

**Frontend:** React 18, React Router v6, Zustand, Axios, Tailwind CSS, Vite  
**Backend:** Node.js, Express, MongoDB, Mongoose

## Setup

### Prerequisites

- Node.js v16+
- MongoDB (local or Atlas)

### Backend

```bash
cd backend
npm install
# edit .env with your MONGODB_URI
npm run seed    # seed sample data
npm run dev     # starts on port 5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev     # starts on port 3000
```

Open http://localhost:3000 in browser.

## API Endpoints

**Products**
- `GET /api/products` - list products (supports ?search, ?page, ?limit, ?sort, ?minPrice, ?maxPrice)
- `GET /api/products/:id` - single product
- `GET /api/products/category/:slug` - products by category
- `POST /api/products` - create product
- `PUT /api/products/:id` - update product
- `DELETE /api/products/:id` - delete product

**Categories**
- `GET /api/categories` - all categories
- `GET /api/categories/slug/:slug` - category by slug
- `POST /api/categories` - create category

**Orders**
- `POST /api/orders` - place order
- `GET /api/orders` - list orders
- `GET /api/orders/number/:orderNumber` - get order by number
- `PUT /api/orders/:id/status` - update status

A Postman collection is included at `backend/Blinkit-Drinks-API.postman_collection.json`.

## Project Structure

```
backend/
  controllers/    # request handlers
  models/         # mongoose schemas
  routes/         # express routes
  scripts/        # seed script
  server.js

frontend/
  src/
    components/   # reusable UI components
    pages/        # route pages
    services/     # API calls
    store/        # zustand cart store
    utils/        # axios instance
    App.jsx
```

## Limitations

- No user auth (not required for the assignment)
- No payment processing — orders are placed directly
- No admin panel
- Product images are placeholder URLs

## License

Educational project for internship assignment.