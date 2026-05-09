# Todo App Backend

Backend API for user authentication and todo task management using Express, Node.js, and MongoDB.

## Folder Structure

src/

- config/
- service/
- controller/
- api/
- model/
- middleware/

## Setup

1. Install dependencies:
   npm install

2. Create environment file:
   cp .env.example .env

3. Start development server:
   npm run dev

## API Endpoints

### Auth

- POST /api/auth/register
  - body: { "username": "john", "email": "john@example.com", "password": "123456" }
- POST /api/auth/login
  - body: { "email": "john@example.com", "password": "123456" }

### Tasks (Protected: Bearer Token)

- POST /api/tasks
  - body: { "title": "Buy milk", "description": "2 liters" }
- PATCH /api/tasks/:taskId/complete
- DELETE /api/tasks/:taskId
