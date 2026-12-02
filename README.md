# 🎉 EventHive API

A scalable, modular backend API for managing community events, ticket bookings, seat inventory, authentication, and role-based access control.

EventHive is built with **Node.js, TypeScript, Express.js, PostgreSQL, JWT, and bcrypt** following a feature-based layered architecture.

---

## 🚀 Live Deployment

**Live API:**  
https://eventhive-alpha-ashy.vercel.app/

**GitHub Repository:**  
https://github.com/tahsin-99/Next-Level-A2

**Interview Video:**  
https://drive.google.com/drive/folders/17FtvTkXbw7-XzcQ84OKkTJR-0A87Ztq8?usp=sharing



## ✨ Features

- User registration and login
- JWT-based authentication
- Role-based authorization
- Attendee and organizer roles
- Event creation, update, and deletion
- Public event browsing
- Event search
- Ticket booking
- Automatic seat availability management
- Automatic ticket price calculation
- Booking history
- Booking cancellation
- PostgreSQL database
- Parameterized SQL queries
- Password hashing with bcrypt
- Centralized error handling
- Modular and layered project architecture

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| TypeScript | Type-safe development |
| Express.js | REST API framework |
| PostgreSQL | Relational database |
| `pg` | PostgreSQL native driver |
| bcrypt | Password hashing |
| jsonwebtoken | JWT authentication |
| Zod | Request validation |
| dotenv | Environment configuration |
| CORS | Cross-origin resource sharing |

---

## 📂 Project Structure

```text
src/
├── config/
│   └── index.ts
├── db/
│   └── db.ts
├── middleware/
│   ├── auth.middleware.ts
│   └── error.middleware.ts
├── modules/
│   ├── auth/
│   ├── bookings/
│   └── events/
├── types/
│   └── index.d.ts
├── utils/
│   ├── appError.ts
│   ├── jwtHelpers.ts
│   └── passwordHelper.ts
├── app.ts
└── server.ts
```

---

# ⚙️ Installation & Setup

## 1. Clone the repository

```bash
git clone https://github.com/yourusername/eventhive-api.git
```

## 2. Go to the project directory

```bash
cd eventhive-api
```

## 3. Install dependencies

```bash
npm install
```

## 4. Create `.env`

Create a `.env` file in the root directory:

```env
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
PORT=3000
```

---

## 🔐 Environment Variables

Create a `.env.example` file:

```env
DATABASE_URL=
JWT_SECRET=
JWT_EXPIRES_IN=1d
PORT=3000
```

### Environment variable description

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL database connection URL |
| `JWT_SECRET` | Secret key used to sign and verify JWT tokens |
| `JWT_EXPIRES_IN` | JWT expiration duration |
| `PORT` | Port where the Express server runs |

---

## ▶️ Run the Project

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

The server will run on:

```text
http://localhost:3000
```

---

# 🔐 Authentication

EventHive uses **JWT authentication**.

The JWT payload contains:

```json
{
  "id": 1,
  "role": "organizer"
}
```

For protected routes, send the token through the `Authorization` header.

Both formats are supported:

```text
Authorization: Bearer <JWT_TOKEN>
```

or

```text
Authorization: <JWT_TOKEN>
```

### Authentication Errors

| Status | Meaning |
|---|---|
| `401` | Missing, malformed, expired, or invalid token |
| `403` | Valid token but insufficient permission |

---

# 👥 User Roles

## Attendee

An attendee can:

- Register
- Login
- Browse events
- Search events
- Book tickets
- View their own bookings
- Cancel their own bookings

## Organizer

An organizer can:

- Register
- Login
- Browse events
- Search events
- Book tickets for other organizers' events
- View their own bookings
- Cancel their own bookings
- Create their own events
- Update their own events
- Delete their own events

An organizer **cannot book tickets for their own event**.

---

# 🌐 API Documentation

Base URL:

```text
/api/v1
```

---

## 1. User Registration

### Endpoint

```http
POST /api/v1/auth/signup
```

### Access

Public

### Request Body

```json
{
  "name": "Sarah Connor",
  "email": "sarah@eventhive.com",
  "password": "securePassword123",
  "role": "organizer"
}
```

`role` is optional.

If omitted:

```text
role = attendee
```

Accepted roles:

```text
attendee
organizer
```

### Success Response

**201 Created**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "name": "Sarah Connor",
    "email": "sarah@eventhive.com",
    "role": "organizer",
    "created_at": "2026-11-15T09:00:00.000Z",
    "updated_at": "2026-11-15T09:00:00.000Z"
  }
}
```

### Error Responses

```text
400 - Validation failure
409 - Email already registered
```

---

# 2. User Login

### Endpoint

```http
POST /api/v1/auth/login
```

### Access

Public

### Request Body

```json
{
  "email": "sarah@eventhive.com",
  "password": "securePassword123"
}
```

### Success Response

**200 OK**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "JWT_TOKEN",
    "user": {
      "id": 1,
      "name": "Sarah Connor",
      "email": "sarah@eventhive.com",
      "role": "organizer"
    }
  }
}
```

### Error Responses

```text
400 - Validation failure
401 - Invalid email or password
```

---

# 📅 Events API

## 3. Create Event

### Endpoint

```http
POST /api/v1/events
```

### Access

Organizer only

### Headers

```text
Authorization: Bearer <JWT_TOKEN>
```

### Request Body

```json
{
  "title": "TypeScript Advanced Architecture",
  "description": "Deep dive into enterprise TS patterns and modular design.",
  "category": "tech",
  "date": "2026-12-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500.00
}
```

`organizer_id` must **not** be received from the request body.

It must be taken from:

```text
req.user.id
```

`available_seats` is automatically initialized with `total_seats`.

### Success Response

**201 Created**

```json
{
  "success": true,
  "message": "Event created successfully",
  "data": {
    "id": 1,
    "title": "TypeScript Advanced Architecture",
    "description": "Deep dive into enterprise TS patterns and modular design.",
    "category": "tech",
    "date": "2026-12-10T10:00:00.000Z",
    "location": "Dhaka Tech Hub",
    "total_seats": 50,
    "available_seats": 50,
    "price": "1500.00",
    "organizer_id": 1,
    "created_at": "2026-11-15T10:30:00.000Z",
    "updated_at": "2026-11-15T10:30:00.000Z"
  }
}
```

### Error Responses

```text
400 - Validation failure
401 - Missing/invalid token
403 - Caller is not an organizer
```

---

# 4. Get All Events

### Endpoint

```http
GET /api/v1/events
```

### Optional Search

```http
GET /api/v1/events?search=TypeScript
```

### Access

Public

### Search Behavior

The `search` parameter performs a case-insensitive partial search against:

- `title`
- `description`

Example:

```text
GET /api/v1/events?search=typescript
```

### Success Response

**200 OK**

```json
{
  "success": true,
  "message": "Events retrieved successfully",
  "data": [
    {
      "id": 1,
      "title": "TypeScript Advanced Architecture",
      "description": "Deep dive into enterprise TS patterns and modular design.",
      "category": "tech",
      "date": "2026-12-10T10:00:00.000Z",
      "location": "Dhaka Tech Hub",
      "total_seats": 50,
      "available_seats": 50,
      "price": "1500.00",
      "organizer_id": 1,
      "created_at": "2026-11-15T10:30:00.000Z",
      "updated_at": "2026-11-15T10:30:00.000Z"
    }
  ]
}
```

Events are returned newest first using:

```sql
ORDER BY created_at DESC
```

If there are no events:

```json
{
  "success": true,
  "message": "Events retrieved successfully",
  "data": []
}
```

---

# 5. Get Single Event

### Endpoint

```http
GET /api/v1/events/:id
```

### Access

Public

### Example

```http
GET /api/v1/events/1
```

### Success Response

**200 OK**

```json
{
  "success": true,
  "message": "Event retrieved successfully",
  "data": {
    "id": 1,
    "title": "TypeScript Advanced Architecture",
    "description": "Deep dive into enterprise TS patterns and modular design.",
    "category": "tech",
    "date": "2026-12-10T10:00:00.000Z",
    "location": "Dhaka Tech Hub",
    "total_seats": 50,
    "available_seats": 50,
    "price": "1500.00",
    "organizer_id": 1,
    "organizer": {
      "id": 1,
      "name": "Sarah Connor",
      "email": "sarah@eventhive.com"
    },
    "created_at": "2026-11-15T10:30:00.000Z",
    "updated_at": "2026-11-15T10:30:00.000Z"
  }
}
```

### Error Responses

```text
400 - Invalid id
404 - Event not found
```

---

# 6. Update Event

### Endpoint

```http
PATCH /api/v1/events/:id
```

### Access

Only the organizer who created the event.

### Headers

```text
Authorization: Bearer <JWT_TOKEN>
```

### Updatable Fields

```text
title
description
category
date
location
total_seats
price
```

At least one field is required.

### Request Body

```json
{
  "title": "TypeScript Masterclass",
  "total_seats": 60
}
```

Only fields included in the request body are updated.

### Seat Adjustment

When `total_seats` is changed:

```text
available_seats = new_total_seats - confirmed_tickets_sold
```

For example:

```text
Current total seats = 50
Sold tickets = 10

New total seats = 60

Available seats = 60 - 10
                 = 50
```

If the new total is lower than the number of tickets already sold, the request must fail with:

```text
400 Bad Request
```

Changing the event price affects **future bookings only**.

Existing bookings keep their original `total_price`.

### Success Response

**200 OK**

```json
{
  "success": true,
  "message": "Event updated successfully",
  "data": {
    "id": 1,
    "title": "TypeScript Masterclass",
    "description": "Deep dive into enterprise TS patterns and modular design.",
    "category": "tech",
    "date": "2026-12-10T10:00:00.000Z",
    "location": "Dhaka Tech Hub",
    "total_seats": 60,
    "available_seats": 60,
    "price": "1500.00",
    "organizer_id": 1,
    "created_at": "2026-11-15T10:30:00.000Z",
    "updated_at": "2026-11-15T11:00:00.000Z"
  }
}
```

### Error Responses

```text
400 - Validation failure / empty body / total_seats below tickets sold
401 - Missing/invalid token
403 - Not the owner
404 - Event not found
```

---

# 7. Delete Event

### Endpoint

```http
DELETE /api/v1/events/:id
```

### Access

Only the organizer who created the event.

### Headers

```text
Authorization: Bearer <JWT_TOKEN>
```

### Business Rule

An event cannot be deleted if it has any:

```text
confirmed
```

bookings.

If confirmed bookings exist:

```text
400 Bad Request
```

If only cancelled bookings remain, the event can be deleted.

Cancelled bookings are removed through cascade deletion.

### Success Response

**200 OK**

```json
{
  "success": true,
  "message": "Event deleted successfully",
  "data": null
}
```

### Error Responses

```text
400 - Event has confirmed bookings
401 - Missing/invalid token
403 - Not the owner
404 - Event not found
```

---

# 🎟️ Bookings API

## 8. Book Event Tickets

### Endpoint

```http
POST /api/v1/bookings
```

### Access

Authenticated attendee or organizer

### Headers

```text
Authorization: Bearer <JWT_TOKEN>
```

### Request Body

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

### Booking Rules

1. Event must exist.
2. Organizers cannot book their own events.
3. Event date must not have passed.
4. Available seats must be greater than or equal to requested tickets.
5. Total price is calculated automatically.
6. Available seats are reduced automatically.
7. Booking status is set to `confirmed`.

### Price Calculation

```text
total_price = event.price × tickets_booked
```

Example:

```text
Event price = 1500
Tickets = 2

Total price = 1500 × 2
            = 3000
```

### Success Response

**201 Created**

```json
{
  "success": true,
  "message": "Tickets booked successfully",
  "data": {
    "id": 1,
    "event_id": 1,
    "attendee_id": 2,
    "tickets_booked": 2,
    "total_price": "3000.00",
    "status": "confirmed",
    "created_at": "2026-11-15T11:15:00.000Z",
    "updated_at": "2026-11-15T11:15:00.000Z"
  }
}
```

### Error Responses

```text
400 - Validation failure / insufficient seats / event already passed
401 - Missing/invalid token
403 - Organizer booking own event
404 - Event not found
```

---

# 9. Get User Bookings

### Endpoint

```http
GET /api/v1/bookings
```

### Access

Any authenticated user

The API returns only bookings belonging to:

```text
req.user.id
```

Bookings are returned newest first.

### Headers

```text
Authorization: Bearer <JWT_TOKEN>
```

### Success Response

**200 OK**

```json
{
  "success": true,
  "message": "Bookings retrieved successfully",
  "data": [
    {
      "id": 1,
      "event": {
        "id": 1,
        "title": "TypeScript Masterclass",
        "date": "2026-12-10T10:00:00.000Z",
        "location": "Dhaka Tech Hub"
      },
      "tickets_booked": 2,
      "total_price": "3000.00",
      "status": "confirmed",
      "created_at": "2026-11-15T11:15:00.000Z"
    }
  ]
}
```

If there are no bookings:

```json
{
  "success": true,
  "message": "Bookings retrieved successfully",
  "data": []
}
```

### Error Response

```text
401 - Missing/invalid token
```

---

# 10. Cancel Booking

### Endpoint

```http
PATCH /api/v1/bookings/:id/cancel
```

### Access

Authenticated user who owns the booking.

### Headers

```text
Authorization: Bearer <JWT_TOKEN>
```

### Business Rules

1. Booking must exist.
2. The booking must belong to the authenticated user.
3. A cancelled booking cannot be cancelled again.
4. Event must not have already started.
5. Booking status changes to `cancelled`.
6. Cancelled tickets are added back to `available_seats`.

### Success Response

**200 OK**

```json
{
  "success": true,
  "message": "Booking cancelled successfully",
  "data": {
    "id": 1,
    "event_id": 1,
    "attendee_id": 2,
    "tickets_booked": 2,
    "total_price": "3000.00",
    "status": "cancelled",
    "created_at": "2026-11-15T11:15:00.000Z",
    "updated_at": "2026-11-15T12:00:00.000Z"
  }
}
```

### Error Responses

```text
400 - Invalid id / event already passed
401 - Missing/invalid token
403 - Booking belongs to another user
404 - Booking not found
409 - Booking already cancelled
```

---

# 📊 Database Schema

## Users

```text
users
├── id
├── name
├── email
├── password
├── role
├── created_at
└── updated_at
```

### Roles

```text
attendee
organizer
```

---

## Events

```text
events
├── id
├── title
├── description
├── category
├── date
├── location
├── total_seats
├── available_seats
├── price
├── organizer_id
├── created_at
└── updated_at
```

`organizer_id` references:

```text
users.id
```

---

## Bookings

```text
bookings
├── id
├── event_id
├── attendee_id
├── tickets_booked
├── total_price
├── status
├── created_at
└── updated_at
```

`event_id` references:

```text
events.id
```

`attendee_id` references:

```text
users.id
```

---

# 🔒 Database Security

All database operations use parameterized SQL queries.

Example:

```typescript
await pool.query(
  "SELECT * FROM users WHERE email = $1",
  [email]
);
```

User input is never directly concatenated into SQL queries.

This helps prevent SQL injection.

---

# 🔑 Password Security

Passwords are never stored as plain text.

Passwords are hashed using:

```text
bcrypt
```

Only the hashed password is stored in PostgreSQL.

The password is never returned in API responses.

---

# 🛡️ Error Handling

EventHive uses centralized error handling through Express middleware.

Standard success response:

```json
{
  "success": true,
  "message": "Operation description",
  "data": {}
}
```

Standard error response:

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    {
      "field": "tickets_booked",
      "message": "Must be at least 1"
    }
  ]
}
```

Raw SQL errors and stack traces should not be exposed to API clients.

---

# 📌 HTTP Status Codes

| Status | Meaning |
|---|---|
| `200` | Successful GET, PATCH, DELETE |
| `201` | Successful resource creation |
| `400` | Validation or business-rule error |
| `401` | Missing/invalid/expired JWT |
| `403` | Insufficient permissions |
| `404` | Resource not found |
| `409` | Duplicate/conflicting state |
| `500` | Unexpected server/database error |

---

# 🧪 API Testing

You can test the API using:

- Postman
- Thunder Client
- Insomnia
- REST Client

### Recommended testing flow

```text
1. Register user
       ↓
2. Login
       ↓
3. Copy JWT token
       ↓
4. Create organizer event
       ↓
5. Browse events
       ↓
6. Login as attendee
       ↓
7. Book event tickets
       ↓
8. Check bookings
       ↓
9. Cancel booking
```

---

# 🎤 Technical Interview Video

For the technical interview, I selected two questions from the assignment requirements.

### Interview Video

https://drive.google.com/your-video-link

The video covers:

1. JWT Authentication Flow
2. Role-Based Authorization (RBAC)

> Replace this URL with your actual public Google Drive or YouTube unlisted video link.

---

# 🚀 Deployment

The backend is deployed using:

```text
Render
```

PostgreSQL database is hosted using:

```text
NeonDB
```

### Production API

```text
https://your-eventhive-api.onrender.com
```

> Replace the URL above with your actual deployment URL.

---

# 📋 Submission Checklist

- [x] TypeScript backend
- [x] Express 5
- [x] PostgreSQL
- [x] Native `pg` driver
- [x] JWT authentication
- [x] bcrypt password hashing
- [x] Role-based authorization
- [x] Parameterized SQL queries
- [x] Centralized error handling
- [x] Event CRUD
- [x] Event search
- [x] Ticket booking
- [x] Seat inventory management
- [x] Booking history
- [x] Booking cancellation
- [x] `.env.example`
- [x] API documentation
- [x] Deployment
- [x] Technical interview video

---

# 👨‍💻 Author

**Tahsin Sikder Prithul**

GitHub:  
https://github.com/tahsin-99

LinkedIn:  
https://www.linkedin.com/in/tahsin-sikder99/

---

## 📄 License

This project was created for educational and assignment purposes.
