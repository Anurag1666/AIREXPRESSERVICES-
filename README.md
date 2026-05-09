# AIREXPRESSERVICES Courier & Logistics App

Full-stack courier and logistics web application for **AIREXPRESSERVICES** using React, Vite, Tailwind CSS, Express, MongoDB, Mongoose and JWT authentication.

## Company

- Email: AIREXPRESSERVICES@gmail.com
- Phone: +91 88002 62022
- Location: Delhi, India

## Structure

```text
backend/   Express REST API, MongoDB models, JWT auth, admin routes
frontend/  React Vite app, Tailwind UI, routes, dashboards, API integration
```

## Quick Start

1. Configure backend:

```bash
cd backend
copy .env.example .env
npm install
npm run dev
```

2. Configure frontend:

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`; backend runs at `http://localhost:5000`.

## Create an Admin User

Run the admin seed command:

```bash
cd backend
npm run seed:admin
```

Default local credentials are `admin@airexpresservices.com` / `admin123`. Override them with `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `backend/.env`.

## Deployment

- Frontend: Vercel or Netlify. Set `VITE_API_URL` to your backend URL plus `/api`.
- Backend: Render or Railway. Set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` and SMTP variables.
- Database: MongoDB Atlas.

## API Documentation

Base URL: `/api`

### Auth

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/auth/register` | Public | Register user |
| POST | `/auth/login` | Public | User login |
| POST | `/auth/admin/login` | Public | Admin login |
| GET | `/auth/me` | User/Admin | Current profile |

### Shipments

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/shipments/track/:trackingNumber` | Public | Track shipment by ID |
| POST | `/shipments/calculate` | Public | Calculate price |
| POST | `/shipments` | User/Admin | Create shipment |
| GET | `/shipments/my` | User/Admin | User shipment list |
| GET | `/shipments/:id` | User/Admin | Shipment detail |

### Admin

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/admin/analytics` | Admin | Revenue and delivery stats |
| GET | `/admin/users` | Admin | Manage users |
| PATCH | `/admin/users/:id` | Admin | Update user |
| DELETE | `/admin/users/:id` | Admin | Delete user |
| GET | `/admin/shipments?q=&status=` | Admin | Search/filter shipments |
| PATCH | `/admin/shipments/:id` | Admin | Edit shipment |
| POST | `/admin/shipments/:id/tracking` | Admin | Add tracking update |
| DELETE | `/admin/shipments/:id` | Admin | Delete shipment |
| GET | `/admin/messages` | Admin | Contact messages |

### Contact

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/contact` | Public | Submit contact form |

## Security Included

JWT authentication, bcrypt password hashing, role authorization, Helmet, rate limiting, MongoDB query sanitization, request validation and centralized error handling.
