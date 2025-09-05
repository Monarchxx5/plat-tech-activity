# Task Manager Backend API

A simple task manager backend system built with Express.js, MongoDB, and JWT authentication.

## Features

- User authentication with JWT tokens
- Task CRUD operations (Create, Read, Update, Delete)
- Task filtering and sorting
- User-specific task management
- CORS enabled for frontend integration
- Input validation and error handling

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the server directory with the following variables:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://cjtajanlangit123_db_user:Password1@cluster0.ou2uuel.mongodb.net/taskmanager
   JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
   JWT_EXPIRE=7d
   ```

4. The application is configured to use MongoDB Atlas cloud database

5. Start the server:
   ```bash
   # Development mode with nodemon
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

#### Login
- **POST** `/api/auth/login`
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Login successful",
    "token": "jwt_token_here",
    "user": {
      "id": "user_id",
      "username": "username",
      "email": "user@example.com"
    }
  }
  ```

#### Get Current User
- **GET** `/api/auth/me`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
  ```json
  {
    "success": true,
    "user": {
      "id": "user_id",
      "username": "username",
      "email": "user@example.com"
    }
  }
  ```

### Tasks

#### Get All Tasks
- **GET** `/api/tasks`
- **Headers:** `Authorization: Bearer <token>`
- **Query Parameters:**
  - `status` (string): Filter by status (pending, in-progress, completed)
  - `priority` (string): Filter by priority (low, medium, high)
  - `search` (string): Search by keyword in title or description
  - `sortBy` (string): Sort field (default: createdAt)
  - `sortOrder` (string): Sort order (asc/desc, default: desc)

#### Get Single Task
- **GET** `/api/tasks/:id`
- **Headers:** `Authorization: Bearer <token>`

#### Create Task
- **POST** `/api/tasks`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
    "title": "Task title",
    "description": "Task description (optional)",
    "status": "pending",
    "priority": "medium",
    "dueDate": "2024-12-31T23:59:59.000Z"
  }
  ```

#### Update Task
- **PUT** `/api/tasks/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Body:** (all fields optional)
  ```json
  {
    "title": "Updated title",
    "description": "Updated description",
    "status": "in-progress",
    "priority": "high",
    "dueDate": "2024-12-31T23:59:59.000Z"
  }
  ```

#### Delete Task
- **DELETE** `/api/tasks/:id`
- **Headers:** `Authorization: Bearer <token>`

#### Toggle Task Status
- **PATCH** `/api/tasks/:id/toggle`
- **Headers:** `Authorization: Bearer <token>`
- **Description:** Cycles through statuses: pending → in-progress → completed → pending

### Health Check
- **GET** `/api/health`
- **Response:**
  ```json
  {
    "success": true,
    "message": "Task Manager API is running",
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
  ```

## Database Models

### User
- `username` (String, required, unique)
- `email` (String, required, unique)
- `password` (String, required, hashed)
- `createdAt` (Date)
- `updatedAt` (Date)

### Task
- `title` (String, required)
- `description` (String, optional)
- `status` (String, enum: pending/in-progress/completed, default: pending)
- `priority` (String, enum: low/medium/high, default: medium)
- `dueDate` (Date, optional)
- `user` (ObjectId, reference to User)
- `createdAt` (Date)
- `updatedAt` (Date)

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Input validation and sanitization
- CORS configuration
- Protected routes with authentication middleware

## Development

### Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

### Project Structure
```
server/
├── config/
│   └── database.js
├── middleware/
│   └── auth.js
├── models/
│   ├── User.js
│   └── Task.js
├── routes/
│   ├── auth.js
│   └── tasks.js
├── package.json
├── server.js
└── README.md
```

## Notes

- This API does not include user registration. Users must be created directly in the database or through a separate admin interface.
- JWT tokens expire after 7 days by default (configurable via JWT_EXPIRE environment variable).
- All task operations are scoped to the authenticated user.
- The API includes comprehensive input validation and error handling.
