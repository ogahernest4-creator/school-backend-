# SchoolDesk Backend

Backend API for the SchoolDesk school management frontend.

## Technology

- Node.js 26 LTS
- TypeScript
- Express 5
- PostgreSQL
- Prisma ORM 7

We use PostgreSQL because school data has clear relationships: students belong to classes, attendance belongs to classes and dates, and scores link students, subjects, terms, and academic sessions.

## Requirements

- Node.js 26 LTS and npm
- PostgreSQL running locally or a hosted PostgreSQL database

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and enter your own values.

3. Create a PostgreSQL database named `schooldesk` (or change the name in `DATABASE_URL`).

4. Generate the Prisma client and create database tables:

   ```bash
   npm run db:generate
   npm run db:migrate -- --name init
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:4000/api/health`. You should receive a JSON response confirming that the API is running.

## Important

- Never commit your real `.env` file or database credentials.
- Passwords will be stored as secure hashes, never as plain text.
- The health endpoint is the first setup milestone. Authentication and school-management endpoints will be added in subsequent steps.
- The frontend currently uses browser localStorage and demo accounts. It is not connected to this API yet.
