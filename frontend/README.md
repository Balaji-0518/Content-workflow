# Content Publishing Workflow System

## Project Overview
This project is a full-stack Content Publishing Workflow System built using the MERN stack. It supports role-based access for AUTHORS and EDITORS, allowing authors to create content and editors to review, publish, or reject content based on workflow rules.

The system enforces a critical business rule: once content is published, it cannot be edited again.

---

## Tech Stack
- Frontend: React (Vite)
- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- Authentication: JWT (JSON Web Tokens)

---

## Running the Frontend

From the `frontend` directory, run `npm start` or `npm run dev` to start the Vite development server.

---

## User Roles & Permissions

### AUTHOR
- Register and login
- Create content (title and body)
- View own content and status (DRAFT / PUBLISHED / REJECTED)

### EDITOR
- Register and login
- View all submitted content
- Publish or reject content
- Cannot modify already published content

---

## API Endpoints

### Authentication
- POST `/api/auth/register` – Register user
- POST `/api/auth/login` – Login user

### Content
- POST `/api/content` – Create content (AUTHOR)
- GET `/api/content/my` – View own content (AUTHOR)
- GET `/api/content` – View all content (EDITOR)
- PUT `/api/content/:id/status` – Publish/Reject content (EDITOR)

---

## Business Rule Enforcement
- Once content status is set to **PUBLISHED**, it cannot be edited or changed again.
- Any attempt to modify published content results in an error response.

---
