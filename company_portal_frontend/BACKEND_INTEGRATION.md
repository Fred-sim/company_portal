# Backend Integration Guide

## API Endpoints

When the backend is ready, update `.env` with:

```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_USE_MOCK=false
```

## Expected API Structure

### POST /api/auth/login
Request: `{ email, password }`
Response: `{ user: { id, name, email, role, branch, position, avatar } }`

### POST /api/auth/logout
Response: `{ success: true }`

### GET /api/users
Response: `[{ id, name, email, role, branch, position, avatar }]`

### GET /api/users?branch=New%20York
Response: Filter by branch

### GET /api/tasks
Response: `[{ id, title, branch, assignedTo, status, dueDate }]`

### GET /api/tasks?branch=New%20York
Response: Filter by branch

### PUT /api/tasks/:id
Request: `{ status }`

### GET /api/announcements
Response: `[{ id, title, content, branch, date }]`

### GET /api/announcements?branch=New%20York
Response: Filter by branch (including "all" branch)

### GET /api/branches
Response: `[{ id, name, address, employees }]`

## Database Schema Reference

```sql
-- Users
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE,
  password VARCHAR(255),
  role ENUM('employee', 'employer'),
  branch VARCHAR(255),
  position VARCHAR(255),
  avatar VARCHAR(512)
);

-- Tasks
CREATE TABLE tasks (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255),
  branch VARCHAR(255),
  assignedTo INT REFERENCES users(id),
  status ENUM('pending', 'in-progress', 'completed'),
  dueDate DATE
);

-- Announcements
CREATE TABLE announcements (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255),
  content TEXT,
  branch ENUM('all', 'New York', 'Los Angeles', 'Chicago'),
  date DATE
);

-- Branches
CREATE TABLE branches (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255),
  address VARCHAR(255)
);
```