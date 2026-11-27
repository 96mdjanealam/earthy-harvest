# Earthy Harvest

A full-stack organic grocery e-commerce web application built with **Next.js 15 (App Router, TypeScript)** on the frontend and a modular **Node.js / Express 5 / MongoDB** REST API on the backend. Earthy Harvest provides product browsing, search, server-side pagination, cart & address management, Cash on Delivery & Stripe checkout, and a dedicated Seller/Admin portal.

🔗 **Live Site:** [earthy-harvest-client.vercel.app](https://earthy-harvest-client.vercel.app/)  
🔗 **GitHub Repo:** [github.com/96mdjanealam/earthy-harvest](https://github.com/96mdjanealam/earthy-harvest.git)

---

## ✨ Features

- 🛍 **Storefront**: Product catalog, category filtering, live search, and paginated product & order views
- 🔐 **Authentication**: Cookie-based JWT auth for both customers and seller/admin accounts
- 🧑‍💼 **Seller Portal (`/seller`)**: Add products with multi-image Cloudinary uploads, toggle stock status, and view paginated customer orders
- 💳 **Checkout**: Cash on Delivery (COD) and Stripe Checkout with webhook verification
- ⚡ **Performance & UI**: Next.js App Router, `Inter` typography via `next/font/google`, `lucide-react` icons, Tailwind CSS v4, and AVIF/WebP image optimization with responsive art-direction
- 📱 **Fully Responsive**: Optimized for mobile (`320px+`), tablet, and desktop viewports

---

## 📁 Project Structure

```text
earthy-harvest/
├── client/                  # Next.js 15 + TypeScript frontend
│   ├── public/images/       # Static banners, categories, and brand logo
│   ├── src/
│   │   ├── app/             # App Router pages (storefront & /seller/*)
│   │   ├── components/      # Reusable UI, home sections, modals, pagination
│   │   ├── context/         # AppContext (auth, cart, products)
│   │   ├── lib/             # Axios API client, constants, Cloudinary helper
│   │   └── types/           # TypeScript interfaces
│   ├── next.config.ts
│   └── package.json
└── server/                  # Express 5 + Mongoose backend
    ├── src/
    │   ├── config/          # Env validation, MongoDB, Cloudinary, Multer, Stripe
    │   ├── controllers/     # Route handlers (user, seller, product, cart, address, order)
    │   ├── middlewares/     # Auth guards & centralized error handler
    │   ├── models/          # Mongoose schemas (User, Product, Address, Order)
    │   ├── routes/          # Modular Express routers
    │   ├── utils/           # Cookie helpers, pricing, pagination
    │   ├── app.js
    │   └── server.js
    ├── vercel.json
    └── package.json
```

---

## ⚙️ Installation & Local Development

### Prerequisites

- Node.js (v18+)
- MongoDB URI (local or Atlas)
- Stripe account and keys
- Cloudinary credentials

### 1. Clone & Install

```bash
git clone https://github.com/96mdjanealam/earthy-harvest.git
cd earthy-harvest

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Environment Configuration

#### `server/.env` (see `server/.env.example`)

```env
PORT=4000
NODE_ENV=development

# Database
MONGODB_URI=<your-mongodb-uri>
MONGODB_DB_NAME=earthyHarvest

# Auth
JWT_SECRET=<your-jwt-secret>
SELLER_EMAIL=admin@123.com
SELLER_PASSWORD=admin123

# Client CORS Origin (optional)
CLIENT_URL=http://localhost:3000

# Cloudinary
CLOUDINARY_CLOUD_NAME=<your-cloud-name>
CLOUDINARY_API_KEY=<your-api-key>
CLOUDINARY_API_SECRET=<your-api-secret>

# Stripe
STRIPE_PUBLISHABLE_KEY=<your-stripe-publishable-key>
STRIPE_SECRET_KEY=<your-stripe-secret-key>
STRIPE_WEBHOOK_SECRET=<your-stripe-webhook-secret>
```

#### `client/.env` (see `client/.env.example`)

```env
NEXT_PUBLIC_CURRENCY=$
NEXT_PUBLIC_BACKEND_URL=http://localhost:4000
```

### 3. Run Development Servers

**Server:**

```bash
cd server
npm run dev
```

**Client:**

```bash
cd client
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## 🔑 Demo Credentials

- 👤 **Customer Account** (or register a new account in the Sign In modal):
  ```text
  Email:    user@gmail.com
  Password: 123456
  ```

- 🧑‍💼 **Seller / Admin Portal** (`/seller`):
  ```text
  Email:    admin@123.com
  Password: admin123
  ```

---

## 📦 Tech Stack & Dependencies

### Client (`client/package.json`)
- `next` `^15.3.2`, `react` `^19.0.0`, `react-dom` `^19.0.0`, `typescript` `^5.8.3`
- `tailwindcss` `^4.1.3`, `@tailwindcss/postcss` `^4.1.3`
- `lucide-react`, `axios`, `react-hot-toast`

### Server (`server/package.json`)
- `express` `^5.1.0`, `mongoose` `^8.13.2`
- `jsonwebtoken`, `bcryptjs`, `cookie-parser`, `cors`, `dotenv`
- `cloudinary`, `multer`, `stripe`
- `nodemon` (dev)

---

## 🧯 Troubleshooting

- **MongoDB SRV DNS Error (`querySrv ECONNREFUSED`):** `server/src/config/db.js` automatically falls back to `8.8.8.8` / `1.1.1.1` on Windows for `mongodb+srv://` URIs.
- **Network Error in Dev Mode:** Confirm `NEXT_PUBLIC_BACKEND_URL` in `client/.env` has no trailing slash and its origin (`http://localhost:3000` or your Vercel URL) is allowed in `server/src/config/env.js`.
- **Stripe Webhooks:** Ensure `STRIPE_WEBHOOK_SECRET` is set and `/stripe` receives the raw request body.

---

## 👥 Contributor

[@96mdjanealam](https://github.com/96mdjanealam) | Full Stack Developer
