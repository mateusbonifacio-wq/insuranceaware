# InsuranceAware

A comprehensive platform for managing insurance policies, tracking expiration dates, and receiving alerts before policies expire.

## Features

- ✅ User Authentication (Email + Password with JWT)
- ✅ CRUD Operations for Insurance Policies
- ✅ Dashboard with Status Indicators (Active, Near Expiration, Expired)
- ✅ Automated Notification System (Daily checks for expiring policies)
- ✅ Cost-Benefit Summary (Total paid, monthly/annual breakdown)
- ✅ Clean, Modern UI with Tailwind CSS

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router
- Axios

### Backend
- Node.js
- Express
- PostgreSQL
- Prisma ORM
- JWT Authentication
- Node-cron (for scheduled notifications)

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd insuranceaware
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/insuranceaware?schema=public"

# JWT Secret (change this to a secure random string in production)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Server
PORT=5000
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

**Important:** Replace `user`, `password`, and database name in `DATABASE_URL` with your PostgreSQL credentials.

### 3. Database Setup

```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# (Optional) Seed the database with sample data
npm run seed
```

The seed script creates a test user:
- Email: `test@example.com`
- Password: `password123`

### 4. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` directory (optional, defaults to localhost:5000):

```env
VITE_API_URL=http://localhost:5000
```

## Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:3000`

### Production Mode

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### Insurance Policies
- `GET /api/policies` - Get all policies for authenticated user
- `GET /api/policies/summary` - Get cost-benefit summary
- `GET /api/policies/:id` - Get single policy
- `POST /api/policies` - Create new policy
- `PUT /api/policies/:id` - Update policy
- `DELETE /api/policies/:id` - Delete policy

All policy endpoints require authentication (JWT token in Authorization header).

## Database Schema

### User
- `id` (UUID)
- `email` (String, unique)
- `password` (String, hashed)
- `name` (String, optional)
- `createdAt`, `updatedAt`

### InsurancePolicy
- `id` (UUID)
- `userId` (UUID, foreign key)
- `insuranceType` (String: car, home, life, health, etc.)
- `insurerName` (String)
- `startDate` (DateTime)
- `expirationDate` (DateTime)
- `paymentAmount` (Float)
- `paymentFrequency` (String: monthly, annual)
- `policyNumber` (String, optional)
- `createdAt`, `updatedAt`

## Notification System

The application includes a notification service that runs daily at 9:00 AM (configurable via cron schedule). It checks for policies expiring in:
- 30 days
- 14 days
- 7 days
- 1 day

Currently, notifications are logged to the console. To implement actual email/push notifications, update the `sendNotification` function in `backend/src/services/notificationService.js`.

## Project Structure

```
insuranceaware/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── policyController.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── policyRoutes.js
│   │   ├── services/
│   │   │   └── notificationService.js
│   │   └── server.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── PolicyCard.jsx
│   │   │   └── SummaryCard.jsx
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── PolicyForm.jsx
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── .gitignore
└── README.md
```

## Status Indicators

Policies are automatically categorized with status badges:

- **Green (Active)**: More than 30 days until expiration
- **Yellow (Near Expiration)**: 30 days or less until expiration
- **Red (Expired)**: Past expiration date

## Development Notes

- The backend uses Prisma for database operations
- JWT tokens are stored in localStorage on the frontend
- CORS is configured to allow requests from the frontend URL
- The notification service starts automatically when the backend server starts (except in test mode)

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Verify DATABASE_URL in `.env` is correct
- Check that the database exists: `createdb insuranceaware`

### Port Already in Use
- Change `PORT` in backend `.env` file
- Update `FRONTEND_URL` if backend port changes
- Update `VITE_API_URL` in frontend `.env` if needed

### Prisma Issues
- Run `npm run prisma:generate` after schema changes
- Run `npm run prisma:migrate` to apply migrations

## License

ISC

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

