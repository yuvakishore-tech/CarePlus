# CarePlus — Doctor Appointment & Pharmacy Management Platform

CarePlus is a full-stack healthcare management platform that streamlines doctor discovery, appointment scheduling, online pharmacy ordering, and clinic administration across dedicated **Patient**, **Admin**, and **Doctor** experiences.

---

## Key Features

### Patient Frontend (`frontend/`)
- **Account & Auth**: Secure patient registration and login backed by JWT authentication.
- **Doctor Discovery**: Browse doctors by speciality (including General Physician, Gynecologist, Dermatologist, Pediatricians, Neurologist, Gastroenterologist, Dental, and Pulmonologist).
- **Appointment Booking**: View doctor profiles and available time slots, book appointments, and manage/cancel bookings from `/my-appointments`.
- **Payments**: Supports online appointment payments via Stripe and Razorpay (with `/verify` callback handling).
- **Profile Management**: View and update personal profile details on `/my-profile`.
- **Informational Pages**: Home, About, and Contact views with responsive navigation and toast notifications.

### Pharmacy Module
- **Patient Pharmacy Storefront** (`/pharmacy`): Browse the medicine catalog and place pharmacy orders directly from the patient portal.
- **Admin Pharmacy Management** (`admin/src/pages/Admin/Pharmacy.jsx`): View and manage medicines/pharmacy inventory and orders via the backend pharmacy and medicine APIs.

### Admin / Doctor Portal (`admin/`)
- **Role-Based Login**: Unified login flow switching cleanly between Admin and Doctor roles.
- **Admin Dashboard**:
  - Overview metrics (`/admin-dashboard`)
  - View and manage all appointments (`/all-appointments`)
  - Add new doctors with image uploads (`/add-doctor`)
  - Manage doctor list and availability (`/doctor-list`)
- **Doctor Portal**:
  - Doctor dashboard with earnings and appointment summaries (`/doctor-dashboard`)
  - Manage assigned appointments (`/doctor-appointments`)
  - Update doctor profile, fees, and availability (`/doctor-profile`)

### Backend API (`backend/`)
- **RESTful Express Server** with dedicated routers:
  - `/api/user` — Patient auth, profile, appointment booking, cancellation, and payment verification
  - `/api/admin` — Admin auth, doctor creation, appointment oversight, and dashboard stats
  - `/api/doctor` — Doctor auth, profile management, and appointment updates
  - `/api/medicine` — Medicine catalog endpoints
  - `/api/pharmacy` — Pharmacy order and catalog endpoints
- **Persistence**: `fs`-based JSON file storage inside `backend/data/` (`users.json`, `doctors.json`, `appointments.json`, `medicines.json`, `pharmacy.json`).
- **Media & Payments**: Cloudinary integration via Multer for image uploads, plus optional Stripe and Razorpay payment initialization.
- **Health Check**: `GET /` returns `API Working`.

---

## Tech Stack

- **Frontend (`frontend/` & `admin/`)**: React 18, Vite, Tailwind CSS, React Router v6, Axios, React Toastify
- **Backend (`backend/`)**: Node.js, Express.js, JWT, bcrypt, Multer, Cloudinary, Validator, CORS, dotenv, `fs`-based JSON storage
- **Payments (optional)**: Stripe, Razorpay
- **Deployment**: Render (Backend) + Vercel (Patient Frontend & Admin/Doctor Portal)

---

## Brand Palette

| Role | Color Name | Hex |
| --- | --- | --- |
| Primary | Primary Indigo | `#5F6FFF` |
| Accent | Medical Teal | `#0D9488` |
| Status / Success | Status Emerald | `#10B981` |
| Background | Light Slate | `#F8FAFC` |

---

## Project Structure

```text
CarePlus/
├── frontend/          # Patient-facing React + Vite web app (appointments, pharmacy, profile)
│   ├── src/           # Pages, components, context, and assets
│   └── vercel.json    # Vercel SPA rewrite configuration
├── admin/             # Admin & Doctor portal React + Vite web app
│   ├── src/           # Admin/Doctor pages, components, context, and assets
│   └── vercel.json    # Vercel SPA rewrite configuration
├── backend/           # Node.js + Express REST API
│   ├── config/        # Storage/database & Cloudinary setup
│   ├── controllers/   # Request handlers for user, admin, doctor, medicine, pharmacy
│   ├── data/          # fs-based JSON storage files
│   ├── middleware/    # Auth & upload middleware
│   ├── models/        # Data access models for JSON storage
│   ├── routes/        # Express route definitions
│   └── server.js      # App entry point (uses process.env.PORT || 4000)
└── README.md
```

---

## Environment Variables

Create a `.env` file in each respective folder (never commit real secrets).

### `backend/.env`
- `PORT` *(optional; defaults to `4000`)*
- `JWT_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `CLOUDINARY_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_SECRET_KEY`
- `CURRENCY`
- `STRIPE_SECRET_KEY` *(optional)*
- `RAZORPAY_KEY_ID` *(optional)*
- `RAZORPAY_KEY_SECRET` *(optional)*

### `frontend/.env`
- `VITE_BACKEND_URL`
- `VITE_RAZORPAY_KEY_ID` *(optional; required for Razorpay checkout)*

### `admin/.env`
- `VITE_BACKEND_URL`
- `VITE_CURRENCY`

---

## Local Setup

### Prerequisites
- Node.js (v18+ recommended)
- Git

### 1. Clone the repository
```bash
git clone https://github.com/yuvakishore-tech/CarePlus.git
cd CarePlus
```

### 2. Backend API (`backend/`)
```bash
cd backend
npm install
npm run server   # development (nodemon server.js)
# or
npm start        # production (node server.js)
```

### 3. Patient Frontend (`frontend/`)
```bash
cd frontend
npm install
npm run dev      # starts Vite dev server
```

### 4. Admin & Doctor Portal (`admin/`)
```bash
cd admin
npm install
npm run dev      # starts Vite dev server
```

---

## Deployment Notes

- **Backend on Render**:
  - Root Directory: `backend`
  - Build Command: `npm install`
  - Start Command: `npm start`
  - Add the `backend/` environment variables listed above in the Render dashboard.
  - `backend/server.js` automatically binds to `process.env.PORT || 4000` and enables CORS.
- **Patient Frontend on Vercel**:
  - Root Directory: `frontend`
  - Framework Preset: `Vite` (Build: `npm run build`, Output: `dist`)
  - Includes `frontend/vercel.json` with SPA rewrite (`"/(.*)" -> "/index.html"`).
  - Set `VITE_BACKEND_URL` to your deployed Render backend URL.
- **Admin / Doctor Portal on Vercel**:
  - Root Directory: `admin`
  - Framework Preset: `Vite` (Build: `npm run build`, Output: `dist`)
  - Includes `admin/vercel.json` with SPA rewrite (`"/(.*)" -> "/index.html"`).
  - Set `VITE_BACKEND_URL` to your deployed Render backend URL and set `VITE_CURRENCY`.

---

## Live Demo Links

- **Backend API (Render)**: `<add-live-url>`
- **Patient Frontend (Vercel)**: `<add-live-url>`
- **Admin / Doctor Portal (Vercel)**: `<add-live-url>`

---

## License

This project is licensed under the MIT License.
