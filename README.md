# Ginger Cafe • Kitchen — Full MERN Stack Restaurant Web Application
> **Tagline:** *Eat • Relax • Repeat*  
> **Brand Identity:** Premium Black & Gold Theme with Royal Multi-Cuisine Hospitality.

---

## 🌟 Overview

**Ginger Cafe • Kitchen** is a production-grade, responsive, full-stack MERN (MongoDB, Express, React, Node.js) web application designed for a luxury multi-cuisine restaurant and cafe. Patrons can explore dynamic chef-crafted menus, learn about the restaurant heritage and master chefs, discover bespoke catering and celebration services, browse high-resolution photography in an interactive lightbox, book table reservations with instant confirmation codes, and submit inquiries.

Administrators have access to a secured, JWT-protected Admin Dashboard for full CRUD control over dishes, categories, bookings, photos, special offers, and patron inquiries.

---

## ⚡ High Performance & Ultra-Fast API Architecture ("api fast run hone chaiye")

1. **Sub-Millisecond In-Memory Fast Cache (`backend/utils/cache.js`)**:
   - High-throughput tag-based memory cache with TTL.
   - `GET /api/menu`, `GET /api/categories`, `GET /api/services`, `GET /api/gallery`, `GET /api/about`, and `GET /api/offers` serve responses in **under 2-5ms** (`X-Cache: HIT`).
   - Dynamic auto-invalidation: whenever an admin creates, edits, or deletes any item, the respective tag cache is purged instantly.
2. **MongoDB Lean Indexing**:
   - Compound indexes on categories, availability, slug, bestseller flags, and full-text search.
   - All read queries utilize `.lean()` for high-throughput serialization.
3. **Payload Compression & HTTP Security**:
   - Gzip/Brotli compression middleware (`compression`).
   - Security headers with `helmet`.
   - Aggressive static file caching for uploaded assets.

---

## 🎨 Branding & Design System

- **Primary Background:** `#080808`
- **Secondary Background:** `#15110C`
- **Surface / Card Background:** `#1C160F` / `#221B13`
- **Primary Gold:** `#D9A92E`
- **Light Gold Accent:** `#F5D36D`
- **Border Gold:** `#55401C`
- **Typography:**
  - **Headings:** *Playfair Display* (Royal Serif)
  - **Body Text:** *Poppins* (Modern Sans-serif)
- **Brand Logo:** Steaming cloche dish emblem enclosed in a luxury gold rim with Playfair typography.

---

## 📁 Project Structure

```
Ginger/
├── package.json                   # Root orchestrator scripts
├── README.md                      # Comprehensive documentation
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection with pooling
│   ├── controllers/               # MVC Controllers
│   │   ├── aboutController.js
│   │   ├── authController.js
│   │   ├── categoryController.js
│   │   ├── contactController.js
│   │   ├── dashboardController.js
│   │   ├── galleryController.js
│   │   ├── menuController.js
│   │   ├── newsletterController.js
│   │   ├── offerController.js
│   │   ├── reservationController.js
│   │   └── serviceController.js
│   ├── middleware/
│   │   ├── auth.js                # JWT verification & role authorization
│   │   ├── error.js               # Centralized error handler
│   │   └── upload.js              # Multer image storage & validation
│   ├── models/                    # 11 Mongoose Schemas
│   │   ├── About.js
│   │   ├── Admin.js
│   │   ├── Contact.js
│   │   ├── Gallery.js
│   │   ├── MenuCategory.js
│   │   ├── MenuItem.js
│   │   ├── Newsletter.js
│   │   ├── Offer.js
│   │   ├── Reservation.js
│   │   ├── Service.js
│   │   └── Testimonial.js
│   ├── routes/                    # REST API Route declarations
│   ├── services/
│   │   └── seed.js                # Database seeder (24 dishes, 10 categories, etc.)
│   ├── utils/
│   │   └── cache.js               # FastCache & Express caching middleware
│   ├── uploads/                   # Local static uploads folder
│   ├── .env                       # Environment variables
│   ├── .env.example               # Example template
│   └── server.js                  # Main Express server entry point
└── frontend/
    ├── public/
    │   └── logo-icon.svg          # Ginger brand SVG favicon & emblem
    ├── src/
    │   ├── components/
    │   │   ├── common/            # Logo, Navbar, Footer, Button, FoodCard, Modal
    │   │   └── reservation/       # ReservationModal with instant reference card
    │   ├── context/
    │   │   └── AuthContext.jsx    # React Auth context & token storage
    │   ├── layouts/
    │   │   └── MainLayout.jsx     # Navigation, modals, footer, floating WhatsApp
    │   ├── pages/
    │   │   ├── Home.jsx           # Hero, Highlights, Popular Menu, Testimonials
    │   │   ├── About.jsx          # Story, Mission, Vision, Philosophy, Chefs
    │   │   ├── Menu.jsx           # Category tabs, live search, veg filter, sort
    │   │   ├── Services.jsx       # 8 Services & dedicated Catering Proposal form
    │   │   ├── Gallery.jsx        # Dynamic image grid & Lightbox modal
    │   │   ├── Contact.jsx        # Address, hours, Google Maps, Contact Form
    │   │   └── admin/
    │   │       ├── AdminLogin.jsx # Authenticated portal login
    │   │       └── AdminDashboard.jsx # Full management suite
    │   ├── routes/
    │   │   └── ProtectedRoute.jsx # Guard for admin routes
    │   ├── services/
    │   │   └── api.js             # Centralized Axios instance with interceptors
    │   ├── App.jsx                # Router configuration
    │   ├── index.css              # Custom scrollbars, glow utilities, Tailwind
    │   └── main.jsx               # React entry point
    ├── index.html                 # Luxury Google Fonts & metadata
    ├── tailwind.config.js         # Custom palette, fonts, gradients & shadows
    ├── vite.config.js             # Vite build & proxy config
    └── package.json               # Frontend dependencies
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher (v22 tested)
- **MongoDB**: Local MongoDB instance running on `mongodb://127.0.0.1:27017` or MongoDB Atlas URI

### 1. Database Seeding
Seed realistic Indian & multi-cuisine menu items, categories, gallery photography, testimonials, and default admin:
```bash
cd backend
npm run seed
```

### 2. Start Backend Server
```bash
cd backend
npm run dev
# Server will run on http://localhost:5000
```

### 3. Start Frontend Development Server
```bash
cd frontend
npm run dev
# Frontend will run on http://localhost:5173
```

---

## 🔐 Admin Dashboard Credentials

- **URL:** [http://localhost:5173/admin](http://localhost:5173/admin)
- **Email:** `admin@gingercafe.com`
- **Password:** `admin123`

---

## 📋 Website Pages Included

1. **Home (`/`)**:
   - Hero banner with background depth, heading "Good Food, Good Mood", dual CTAs.
   - 4 Pillars: Multi-Cuisine Delight, Premium Ambience, Family Friendly, Great Taste.
   - Popular Menu with dynamic INR pricing, Veg/Non-Veg badges, star ratings.
   - About Ginger introduction with 8+ years experience badge.
   - Special Offers showcase with promo codes and direct reservation triggers.
   - Customer Testimonials with star ratings and patron profiles.
   - Gallery Preview with hover overlay.
   - Table Reservation banner and VIP newsletter signup.

2. **About Us (`/about`)**:
   - Full restaurant backstory and culinary genesis.
   - Mission and Vision statements.
   - Pure food philosophy (farm-to-table, 16-hour simmer, stone-ground spices).
   - Meet the Chefs section featuring Executive Chef, Pastry Master, and Tandoor Specialist.
   - Why Choose Ginger (4 distinct hallmarks).
   - Restaurant statistics and interior dining photography showcase.

3. **Menu (`/menu`)**:
   - 10 Category tabs: All Items, Starters, Main Course, Indian, Chinese, Italian, Pizza, Pasta, Desserts, Beverages.
   - Instant live search by dish name, description, and ingredients.
   - Veg / Non-Veg diet filters.
   - Price sorting (Low to High, High to Low) & Highest Rated sorting.
   - Detail modal showing full ingredients chips, preparation time, and direct reservation CTA.

4. **Services (`/services`)**:
   - 8 Services: Dine-In, Family Dining, Birthday Celebrations, Private Parties, Corporate Events, Table Reservations, Takeaway, Outdoor Catering.
   - Interactive feature checklists for each service.
   - Dedicated Event & Catering Proposal Enquiry Form stored directly in MongoDB.

5. **Gallery (`/gallery`)**:
   - 6 Categories: Restaurant Interior, Food Photography, Special Dishes, Events & Celebrations, Customer Moments, Kitchen & Chefs.
   - Responsive grid with hover captions.
   - Interactive Lightbox with Next/Previous navigation and keyboard-friendly controls.

6. **Contact (`/contact`)**:
   - Contact cards for Address, Phone, Email, and Opening Hours.
   - Interactive Google Map integration.
   - Contact form with client & server validation saving into MongoDB.
   - Direct WhatsApp chat integration.

7. **Table Reservation System**:
   - Prevents past-date reservations.
   - Unique reference generator (`GNT-XXXXXX`).
   - Guest count, time slots, and zone preference (Main Dining, Terrace, Private Lounge, Rooftop).
   - Instant confirmation card with booking details.

8. **Admin Dashboard (`/admin/dashboard`)**:
   - Live metrics (Total Dishes, Bookings, Pending status, Unread Inquiries).
   - Full CRUD for Menu items (Image, price, discount, availability, bestsellers).
   - Category management.
   - Booking management (Confirm, Cancel, Delete, Filter).
   - Gallery photo uploader/manager.
   - Special Offers and Promo Code manager.
   - Contact and Catering proposals manager.

---

## 🛠️ REST API Reference Table

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/login` | Public | Admin login, returns JWT token |
| `GET` | `/api/auth/me` | Private | Returns authenticated admin profile |
| `GET` | `/api/menu` | Public | Cached fast list of menu items with query filters |
| `POST` | `/api/menu` | Private | Create a new menu item |
| `PUT` | `/api/menu/:id` | Private | Update menu item details / availability |
| `DELETE` | `/api/menu/:id` | Private | Delete menu item |
| `GET` | `/api/categories` | Public | Cached list of menu categories |
| `POST` | `/api/categories` | Private | Create category |
| `DELETE` | `/api/categories/:id` | Private | Delete category |
| `POST` | `/api/reservations` | Public | Submit new table booking request |
| `GET` | `/api/reservations` | Private | Get reservations with status/date filters |
| `PUT` | `/api/reservations/:id` | Private | Confirm, cancel, or edit booking |
| `DELETE` | `/api/reservations/:id` | Private | Delete booking record |
| `GET` | `/api/services` | Public | List of dining and catering services |
| `GET` | `/api/gallery` | Public | Gallery images with optional category filter |
| `POST` | `/api/gallery` | Private | Upload/add new gallery photo |
| `DELETE` | `/api/gallery/:id` | Private | Delete gallery photo |
| `GET` | `/api/testimonials` | Public | List of verified patron reviews |
| `POST` | `/api/contact` | Public | Submit contact inquiry or catering request |
| `GET` | `/api/contact` | Private | List inquiries (filter by type/status) |
| `GET` | `/api/offers` | Public | Active promo codes and privileges |
| `POST` | `/api/offers` | Private | Create new promotional discount |
| `GET` | `/api/about` | Public | Brand story, stats, and contact details |
| `PUT` | `/api/about` | Private | Update brand story and restaurant details |
| `POST` | `/api/newsletter` | Public | Subscribe to VIP Gourmet Club |
| `GET` | `/api/dashboard/stats` | Private | High-speed overview metrics for admin |

---

## 📄 License
ISC © Ginger Cafe • Kitchen. Crafted with passion.
