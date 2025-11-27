# Quick Setup Guide

## Step-by-Step Setup

### 1. Install PostgreSQL
Make sure PostgreSQL is installed and running on your system.

### 2. Create Database
```bash
createdb insuranceaware
```

Or using psql:
```bash
psql -U postgres
CREATE DATABASE insuranceaware;
\q
```

### 3. Backend Setup
```bash
cd backend
npm install

# Create .env file (copy the content from README.md)
# Then run:
npm run prisma:generate
npm run prisma:migrate
npm run seed  # Optional: adds test user and sample data
```

### 4. Frontend Setup
```bash
cd ../frontend
npm install
```

### 5. Run the Application

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

### 6. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Test Credentials (after seeding)
- Email: `test@example.com`
- Password: `password123`

## Troubleshooting

### "Cannot find module '@prisma/client'"
Run: `npm run prisma:generate` in the backend directory

### "Database connection error"
- Check PostgreSQL is running
- Verify DATABASE_URL in backend/.env
- Ensure database exists

### "Port 3000/5000 already in use"
- Change ports in respective .env files
- Update CORS settings if needed

