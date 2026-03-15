# Job Portal System (MERN)

Full-stack Job Portal System built with Node.js, Express, MongoDB, React, JWT auth, Axios, React Router and Chart.js.

## Features

### Job Seeker
- Register and login
- View and search jobs
- Pagination on jobs list
- Apply with PDF resume upload
- Track application status

### Recruiter
- Post jobs
- Edit jobs
- Delete jobs
- View applicants per job
- Update applicant status

### Admin
- Manage users and roles
- Manage jobs
- View analytics dashboard charts

## Project Structure

- backend: Express API with MVC architecture
- frontend: React app using Vite

## Backend Setup

1. Go to backend folder.
2. Install dependencies.
3. Create .env using .env.example.
4. Run development server.

Environment variables:
- PORT
- MONGO_URI
- JWT_SECRET
- JWT_EXPIRES_IN
- CLIENT_URL

## Frontend Setup

1. Go to frontend folder.
2. Install dependencies.
3. Create .env using .env.example.
4. Run development server.

Environment variables:
- VITE_API_URL

## Scripts

Backend:
- npm run dev
- npm start

Frontend:
- npm run dev
- npm run build
- npm run preview

## API Overview

Auth:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me

Jobs:
- GET /api/jobs
- GET /api/jobs/:id
- POST /api/jobs
- PUT /api/jobs/:id
- DELETE /api/jobs/:id
- GET /api/jobs/recruiter/my-posts
- GET /api/jobs/:id/applicants

Applications:
- POST /api/applications
- GET /api/applications/me
- PATCH /api/applications/:id/status

Admin:
- GET /api/admin/users
- PATCH /api/admin/users/:id/role
- DELETE /api/admin/users/:id
- GET /api/admin/jobs
- DELETE /api/admin/jobs/:id
- GET /api/admin/analytics

## Notes

- Public registration supports job seeker and recruiter roles.
- Resume uploads are limited to PDF files up to 2MB.
- Create your first admin user directly in MongoDB or promote an existing user role with database tools.
