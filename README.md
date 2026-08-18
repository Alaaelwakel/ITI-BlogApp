# Blog App API

A REST API for a blog app, built with Express and MongoDB (Mongoose). Currently supports Users and Tasks.

## Tech stack

- Node.js (ES Modules)
- Express
- MongoDB + Mongoose
- dotenv
- nodemon (dev)

## Project structure
src/
DB/
connection.db.js # MongoDB connection
User/User.model.js # User schema
Task/Task.model.js # Task schema
Modules/
User/
user.service.js # business logic
user.controller.js # req/res handlers
user.routes.js # route definitions
Task/
task.service.js
task.controller.js
task.routes.js
Middlewares/
globalErrorHandling.js
notFoundMW.js
Utils/
HttpError.js
app.controller.js # wires middleware + routes together
index.js # entry point: loads env, connects DB, starts server


## Setup

1. Clone the repo and install dependencies:
```bash
   npm install
```

2. Create a `.env` file in the project root:

PORT=3000
DB_URI=mongodb://localhost:27017/blog-app
NODE_ENV=development


3. Make sure MongoDB is running locally, then start the server:
```bash
   npm run dev
```

You should see `MongoDB connected: ...` and `Server running on port 3000` in the terminal.

## API routes

### Health check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Confirms the server is running |

### Users

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/users` | `{ name, email, password, role? }` | Create a user |
| GET | `/api/users` | — | Get all users |
| GET | `/api/users/:id` | — | Get one user by id |

### Tasks

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/tasks` | `{ title, description?, status?, priority?, dueDate? }` | Create a task |
| GET | `/api/tasks` | — | Get all tasks |
| GET | `/api/tasks/:id` | — | Get one task by id |
| PUT | `/api/tasks/:id` | any subset of task fields | Update a task |
| DELETE | `/api/tasks/:id` | — | Delete a task |

**Task fields:**
- `status`: `pending` \| `in-progress` \| `completed` (default `pending`)
- `priority`: `low` \| `medium` \| `high` (default `medium`)

## Notes

- `assignedTo` is intentionally left out of the Task schema for now.
- Passwords are stored as-is for now (no hashing yet) — auth is a planned next step.
