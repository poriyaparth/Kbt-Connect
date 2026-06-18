# KBT-Connect — Student Placement Management System

A full-stack MERN application that connects engineering college students with campus placement opportunities. Built with React, Node.js, Express, MongoDB, and Tailwind CSS.

![Tech Stack](https://img.shields.io/badge/React-Vite-blue) ![Node](https://img.shields.io/badge/Node.js-Express-green) ![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen) ![Tailwind](https://img.shields.io/badge/Styling-TailwindCSS-blue)

---

## Features

### For Students
- **Browse Companies** — View all placement opportunities with search, filter, and pagination
- **Apply to Companies** — One-click applications with eligibility checks
- **Track Applications** — Monitor application status (Applied → Under Review → Selected/Rejected)
- **Profile Management** — Update personal and academic info, upload resume
- **Dashboard** — Overview of application stats and recent activity

### For Admins
- **Dashboard** — Key statistics (total students, companies, applications, selections)
- **Manage Companies** — Full CRUD (Create, Read, Update, Delete) for company listings
- **Manage Students** — View student profiles, search/filter, view resumes
- **Manage Applications** — Review all applications, update statuses

---

## Prerequisites

Before you begin, make sure you have these installed:

- **Node.js** (v16 or higher) — [Download](https://nodejs.org/)
- **MongoDB** (local or Atlas) — [Download](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas)
- **npm** (comes with Node.js)

---

## Setup & Installation

### 1. Clone the repository

```bash
cd /path/to/KBT-Connect
```

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create environment file from template
cp .env.example .env

# Edit .env with your actual values:
# MONGO_URI=mongodb://localhost:27017/kbt-connect
# JWT_SECRET=your_super_secret_key_here
# PORT=5000
# FRONTEND_URL=http://localhost:5173
```

### 3. Frontend Setup

```bash
# Navigate to frontend folder
cd ../frontend

# Install dependencies
npm install

# Create environment file from template
cp .env.example .env

# The default value should work:
# VITE_API_URL=http://localhost:5000/api
```

### 4. Seed the Admin User

```bash
# From the backend folder
cd ../backend

# Run the seed script
npm run seed
```

This creates an admin account with:
- **Email:** `admin@kbtconnect.com`
- **Password:** `admin123`

---

## Running the Application

You need **two terminal windows** — one for the backend, one for the frontend.

### Terminal 1 — Start Backend

```bash
cd backend
npm run dev
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 KBT-Connect server running on port 5001
```

### Terminal 2 — Start Frontend

```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v8.x.x  ready in 500ms
  ➜  Local:   http://localhost:5173/
```

### 5. Open in Browser

Go to **http://localhost:5173** to see the app!

---

## API Health Check

Verify the backend is running:

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "ok",
  "message": "KBT-Connect API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Default Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@kbtconnect.com | admin123 |
| Student | Register via the app | — |

---

## Project Structure

```
KBT-Connect/
├── backend/               # Node.js + Express API
│   ├── config/            # Database connection
│   ├── controllers/       # Request handlers
│   ├── middleware/         # Auth, role, upload, error
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API route definitions
│   ├── seed/              # Admin seed script
│   ├── uploads/           # Uploaded resumes
│   ├── utils/             # Helper functions
│   ├── server.js          # App entry point
│   └── package.json
├── frontend/              # React + Vite app
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── context/       # React Context (auth state)
│   │   ├── pages/         # Page components
│   │   ├── services/      # API call functions
│   │   ├── App.jsx        # Router setup
│   │   └── main.jsx       # Entry point
│   └── package.json
├── README.md
└── PROJECT_GUIDE.md
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| MongoDB connection error | Make sure MongoDB is running locally or your Atlas URI is correct |
| Port already in use | Change the PORT in `.env` or kill the process using the port |
| CORS errors | Check that FRONTEND_URL in backend `.env` matches your frontend URL |
| Token expired | Log out and log in again to get a fresh token |

---

## License

MIT
