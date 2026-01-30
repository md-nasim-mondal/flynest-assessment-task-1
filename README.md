# TaskTracker App

A full-stack Task Management Application built with the MERN stack (MongoDB, Express, React, Node.js).

## Live Demo

- **Frontend Deployed Link**: [https://flynest-assessment-task-1.vercel.app](https://flynest-assessment-task-1.vercel.app)
- **Backend Deployed Link**: [https://flynest-assessment-task-1-server.vercel.app](https://flynest-assessment-task-1-server.vercel.app)

## Features

- **Task Management**: Create, Read, Update, and Delete (CRUD) tasks.
- **Filtering & Search**: Filter tasks by status and search by title/description.
- **Authentication**: Simulated email-based login system.
- **Responsive UI**: Beautiful, fully responsive interface built with Tailwind CSS.
- **State Management**: Robust state management using Redux Toolkit.
- **Validation**: Server-side request validation using Zod.

## Tech Stack

### Frontend

- **Framework**: React 19 (Vite)
- **Styling**: Tailwind CSS v4
- **State Management**: Redux Toolkit & RTK Query
- **Routing**: React Router v7
- **UI Components**: Lucide React (Icons), Sonner (Toast Notifications)

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Validation**: Zod

## Setup Instructions

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB (ensure it is running locally or have a connection string ready)

### 1. Backend Setup

1. Navigate to the server directory:

   ```bash
   cd server
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the `server` directory with the following content:

   ```env
   PORT=5000
   DB_URL=mongodb://localhost:27017/flynest-task-1-server-db # Or your MongoDB connection string
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

4. Start the server:
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:5000`.

### 2. Frontend Setup

1. Navigate to the client directory:

   ```bash
   cd client
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the `client` directory with the following content:

   ```env
   VITE_PUBLIC_BASE_API_URL=http://localhost:5000/api/v1
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:5173`.

## Usage

1. Open the application in your browser.
2. Enter an email address to "Log in" (This is a simulated login).
3. Once logged in, you will be redirected to the Dashboard.
4. **Create Task**: Click "New Task" to open the modal and add task details.
5. **Edit Task**: Hover over a task card and click the "Edit" button that appears.
6. **Delete Task**: Click the "Delete" button on a task card.
7. **Filter/Search**: Use the search bar or dropdown to filter tasks.

## API Endpoints

| Method | Endpoint            | Description                                  |
| ------ | ------------------- | -------------------------------------------- |
| GET    | `/api/v1/tasks`     | Get all tasks (requires `email` query param) |
| POST   | `/api/v1/tasks`     | Create a new task                            |
| GET    | `/api/v1/tasks/:id` | Get a specific task                          |
| PATCH  | `/api/v1/tasks/:id` | Update a specific task                       |
| DELETE | `/api/v1/tasks/:id` | Delete a specific task                       |

## License

This project is part of a technical assessment.
