<div align="center">

# 🏗️ RENTORA

### Access equipment. Unlock possibilities.

A modern, full-stack equipment rental marketplace built with **Next.js 16**, **MongoDB**, **Better Auth**, and **Stripe**.

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.10.0-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Better Auth](https://img.shields.io/badge/Better_Auth-1.7.30-7C3AED)](https://www.better-auth.com/)
[![Stripe](https://img.shields.io/badge/Stripe-23.3.0-635BFF?logo=stripe&logoColor=white)](https://stripe.com/)

[![Live Site](https://img.shields.io/badge/🚀_Live_Site-rentora--mocha.vercel.app-7C3AED?style=for-the-badge)](https://rentora-mocha.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-abir9756%2FRent--Ora-181717?style=for-the-badge&logo=github)](https://github.com/abir9756/Rent-Ora)

</div>

---

## 🌐 Live URL

**👉 [https://rentora-mocha.vercel.app](https://rentora-mocha.vercel.app)**

---

## 🎯 Purpose

**RENTORA** is an online equipment rental platform that connects **equipment owners**
with **customers** who need construction, photography, transportation, agriculture,
or electronics equipment without the cost of buying it.

The platform provides a safe, role-based workflow:

- **Customers** browse approved equipment, book rentals, pay securely through Stripe,
  track their rentals, and save favorites.
- **Owners** list their equipment, manage listings, and monitor rental requests.
- **Admins** review and approve equipment, manage all listings and rentals, and control
  user roles.

Equipment submitted by owners stays in a **Pending** state until an admin reviews it,
ensuring only approved equipment is visible to customers for booking and payment.

---

## ✨ Key Features

### 🔐 Authentication & Role-Based Access
- Email/password and Google authentication with **Better Auth**
- MongoDB-backed sessions and users
- Three role-based dashboards: **Customer**, **Owner**, and **Admin**
- Server-side role whitelisting during signup (`customer` / `owner` only)
- Protected routes, protected server actions, and token + role verification on API routes
- Custom unauthorized page for restricted access

### 🛠️ Equipment Management
- Public equipment catalog with search, category, location, rental type, price,
  availability filters, sorting, and pagination
- Grid and list views with responsive equipment cards
- Dedicated equipment detail page with image, specs, tabs, owner info, rental terms,
  and booking panel
- Owners can add, edit, and delete their own equipment
- Owner-created listings always start as **Pending**
- Owners cannot change listing status — only admins can approve or reject

### 🧑‍💼 Admin Controls
- Review equipment and approve, reject, or reset status to Pending
- Delete any equipment listing
- View all users and update roles with role validation
- Self-protection: admins cannot change their own role
- View and monitor all rental applications and payments

### 📅 Booking, Checkout & Payments
- Customers can book only approved and available equipment
- Rental period, quantity, and total price calculation with day/week/month billing
- Stripe Checkout integration
- Payment verification and confirmation flow
- Automatic rental confirmation and premium status update after successful payment
- Only customers can initiate checkout and verify their own payments

### ❤️ Customer Favorites
- Server-backed, customer-specific favorites stored in MongoDB
- Add and remove favorites from equipment cards or detail pages
- Favorites page with pagination, remove, and clear-all actions
- Heart count badges and quick navigation in the navbar, sidebar, profile, and dashboard
- Favorite button clicks take customers directly to their favorites page

### 📊 Dashboards & Profile
- **Customer dashboard:** active rentals, total rentals, total spent, saved equipment
- **Owner dashboard:** owned equipment and incoming rental activity
- **Admin dashboard:** users, equipment, rentals, and payment overview
- Profile management with avatar upload via ImgBB
- Password change and account security settings UI

### 🎨 UI / UX
- Modern dark purple theme with glassmorphism and gradient accents
- Fully responsive layout for mobile, tablet, and desktop
- Reusable shadcn-style components built on `@base-ui/react`
- Toast notifications for actions and errors
- Loading, empty, and error states across the app

---

## 🧱 Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16.4.6 (App Router) |
| UI | React 19.3.1, Tailwind CSS v4, `@base-ui/react` |
| Icons | `lucide-react`, `react-icons` |
| Auth | `better-auth` + `@better-auth/mongo-adapter` |
| Database | MongoDB (`mongodb` driver) |
| Payments | Stripe (`stripe`, `@stripe/stripe-js`) |
| Backend API | Express 5 + MongoDB + Stripe |
| Tooling | ESLint, Prettier, Prettier Tailwind plugin |

---

## 📦 npm Packages Used

### Frontend — Dependencies

| Package | Version | Purpose |
| --- | --- | --- |
| `next` | `^16.4.6` | Next.js App Router framework |
| `react` | `19.3.1` | UI library |
| `react-dom` | `19.3.1` | React DOM renderer |
| `better-auth` | `^1.7.30` | Authentication and session management |
| `@better-auth/mongo-adapter` | `^1.7.30` | MongoDB adapter for Better Auth |
| `mongodb` | `^7.10.0` | MongoDB database driver |
| `stripe` | `^23.3.0` | Server-side Stripe checkout and session verification |
| `@stripe/stripe-js` | `^10.5.0` | Stripe.js client helpers |
| `lucide-react` | `^1.89.0` | Modern icon set |
| `react-icons` | `^5.7.0` | Additional icon library |
| `@base-ui/react` | `^1.9.0` | Accessible headless UI primitives |
| `shadcn` | `^4.24.1` | shadcn component tooling |
| `class-variance-authority` | `^0.7.1` | Component variant styling |
| `cn` | `^0.5.2` | Class name utility |
| `next-themes` | `^0.4.6` | Theme support |
| `tw-animate-css` | `^1.4.0` | Tailwind animation utilities |

### Frontend — Dev Dependencies

| Package | Version | Purpose |
| --- | --- | --- |
| `tailwindcss` | `^4` | Utility-first CSS framework |
| `@tailwindcss/postcss` | `^4` | Tailwind PostCSS integration |
| `eslint` | `^9.39.5` | Code linting |
| `eslint-config-next` | `16.4.6` | Next.js ESLint rules |
| `prettier` | `^3.10.1` | Code formatting |
| `prettier-plugin-tailwindcss` | `^0.8.1` | Tailwind class sorting |

### Backend (`rentora-server`)

| Package | Version | Purpose |
| --- | --- | --- |
| `express` | `^5.3.0` | REST API server |
| `mongodb` | `^7.10.0` | MongoDB driver |
| `stripe` | `^23.3.0` | Stripe checkout and payment verification |
| `cors` | `^2.8.6` | Cross-origin request support |
| `dotenv` | `^18.0.10` | Environment variable loading |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm
- MongoDB database (local or Atlas)
- Stripe account and API keys
- ImgBB API key for profile avatar uploads

### 1. Clone the repository

```bash
git clone https://github.com/abir9756/Rent-Ora.git
cd Rent-Ora
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
BETTER_AUTH_SECRET=your_better_auth_secret
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
MONGODB_URL=your_mongodb_connection_string
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

> ⚠️ Never commit `.env` or expose secret keys.

### 4. Run the backend API

Start the `rentora-server` Express API on port `8000` with its own `.env`:

```env
DB_USER=your_mongodb_user
DB_PASSWORD=your_mongodb_password
STRIPE_SECRET_KEY=your_stripe_secret_key
```

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format JS/JSX files with Prettier |

---

## 🔑 Role Permissions

| Capability | Customer | Owner | Admin |
| --- | :---: | :---: | :---: |
| Browse approved equipment | ✅ | ✅ | ✅ |
| Save / remove favorites | ✅ | — | — |
| Book equipment & pay | ✅ | — | — |
| Track own rentals | ✅ | ✅ (own equipment) | ✅ (all) |
| Add equipment | — | ✅ | — |
| Edit / delete own equipment | — | ✅ | ✅ |
| Approve / reject equipment | — | — | ✅ |
| Manage user roles | — | — | ✅ |

---

## 📁 Project Structure

```text
rentora/
├─ app/
│  ├─ all-equipment/          # Public catalog and equipment detail
│  ├─ api/                    # Auth, checkout session routes
│  ├─ dashboard/
│  │  ├─ admin/               # Admin dashboard, users, equipment, rentals
│  │  ├─ customer/            # Customer dashboard, rentals, favorites
│  │  ├─ owner/               # Owner dashboard, equipment, rentals
│  │  └─ profile/             # Shared profile page
│  ├─ payment/                # Payment and success pages
│  ├─ signIn/ signUp/         # Authentication pages
│  └─ unauthorized/           # Access denied page
├─ components/
│  ├─ all-equipment/          # Listing, detail, booking components
│  ├─ dashboard/              # Role-specific dashboard components
│  ├─ home/                   # Landing page, navbar, footer
│  └─ ui/                     # Reusable shadcn/base-ui components
├─ lib/
│  ├─ action/                 # Protected server actions
│  ├─ api/                    # Server-side API helpers
│  ├─ core/server.js          # Session, token, auth fetch helpers
│  ├─ favorites.js            # Customer favorites store
│  └─ auth.js                 # Better Auth configuration
└─ public/                    # Static images and assets
```

---

## 🔒 Security Highlights

- Server-side session validation on protected routes
- Role-based API middleware: `verifyToken`, `verifyCustomer`, `verifyOwner`, `verifyAdmin`
- Ownership checks for equipment edits/deletes and rental access
- Customer-scoped favorites, applications, and payments
- Protected server mutations using bearer tokens
- Approved-equipment validation before booking, checkout, and rental confirmation
- Stripe session verification bound to the authenticated customer

---

<div align="center">

**Built with ❤️ by [Abir](https://github.com/abir9756)**

⭐ If you like this project, consider giving it a star!

</div>
