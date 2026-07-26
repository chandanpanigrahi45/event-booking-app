# Event Booking MERN App

This project is a complete MERN stack event booking website. It includes a Node.js + Express backend with MongoDB, and a React frontend built with Vite.

## Features

- User registration and login with secure password hashing (bcrypt) and JWT authentication.
- Event listing and event details pages.
- Booking seats for events and tracking user bookings.
- Admin-only page to create new events.
- Protected API routes for user and booking actions.

## Important Concepts Used

### MongoDB + Mongoose
- **MongoDB** is the database used for storing users, events, and bookings.
- **Mongoose** provides schemas, models, and validation for structured data.
- Models used:
  - `User` for account details
  - `Event` for event metadata and available seats
  - `Booking` for event reservations

### Express and REST APIs
- **Express** runs the backend server and exposes routes under `/api`.
- REST endpoints support resource operations:
  - `POST /api/auth/register`
  - `POST /api/auth/login`
  - `GET /api/events`
  - `GET /api/events/:id`
  - `POST /api/bookings`
  - `GET /api/bookings`
- Separate route files and controller modules keep logic organized.

### Authentication and Authorization
- **JWT** (JSON Web Tokens) authenticate users without server-side sessions.
- `authMiddleware` validates tokens and attaches the authenticated user to requests.
- Admin-only routes protect event creation and management.
- The frontend stores the token in `localStorage` and sends it with API requests.

### React Frontend
- **React** handles the website UI and client-side routing.
- **React Router** manages navigation between home, login, register, event detail, bookings, and admin pages.
- **Axios** is used for HTTP requests to the backend API.
- Frontend state is used to keep the user session and render protected pages.

## Running the App

### Backend

1. Open `server/.env` and provide your MongoDB URI and `JWT_SECRET`.
2. Install dependencies:
   ```bash
   cd server
   npm install
   ```
3. Start the backend:
   ```bash
   npm run dev
   ```

### Frontend

1. Install dependencies:
   ```bash
   cd client
   npm install
   ```
2. Start the frontend:
   ```bash
   npm run dev
   ```

Then open the local Vite URL shown in the terminal.

## Notes

- If you want to create an admin account, set `role: "admin"` manually in MongoDB or extend the registration system to support admin invites.
- The app is ready to grow: you can add event search, booking cancellation, event images, payment integration, and richer profile pages.
