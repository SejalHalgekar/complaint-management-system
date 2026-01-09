# Complaint Management System

Simple full-stack Complaint Management System (demo)

Backend: Node.js + Express + Mongoose
Frontend: HTML, CSS, Bootstrap, Vanilla JS

Setup

1. Install dependencies:

```bash
npm install
```

2. Start server:

```bash
npm start
# or
node backend/server.js
```

The server uses the provided MongoDB Atlas connection string and will create the `complaintManagementDB` database automatically when inserting documents.

Endpoints

- `POST /complaints` → Add a complaint
- `GET /complaints` → Retrieve all complaints

Open http://localhost:3000 in your browser to view the UI.

Note: Make sure your environment allows outgoing connections to MongoDB Atlas.
