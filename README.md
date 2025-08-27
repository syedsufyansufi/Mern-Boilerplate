# MERN Boilerplate 🚀

A minimal **MERN stack starter template** with separate backend and frontend.
Configured to run both apps concurrently with a single command.

---

## 📂 Project Structure

```
mern-boilerplate/
├── backend/         # Express + MongoDB backend
│   └── src/         
├── frontend/        # React (Vite) frontend
├── package.json     # Root scripts (concurrently)
└── README.md
```

---

## ⚡ Features

* **Backend**: Node.js, Express, MongoDB, Mongoose
* **Frontend**: React + Vite
* **Dev tools**: Nodemon, Concurrently
* Run **client + server** in one terminal
* `.env.example` for environment variables

---

## 🔧 Setup & Installation

1. **Clone the repo**

   ```bash
   git clone https://github.com/YOUR_USERNAME/mern-boilerplate.git
   cd mern-boilerplate
   ```

2. **Install dependencies**

   ```bash
   npm run install:all
   ```

3. **Add environment variables**

   * Copy `backend/.env.example` → `backend/.env`
   * Update values:

     ```
     PORT=5000
     MONGO_URI=your-mongodb-uri
     ```

---

## 🚀 Running the Project

* **Run backend only**

  ```bash
  npm run server
  ```

* **Run frontend only**

  ```bash
  npm run client
  ```

* **Run both concurrently (recommended)**

  ```bash
  npm run dev
  ```

---

## 🌐 Default URLs

* Backend → `http://localhost:5000`
* Frontend → `http://localhost:5173` (Vite default)

If you use Create React App, frontend runs on `http://localhost:3000`.

---

## 🛠 API Example

Health check route:

```http
GET http://localhost:5000/api/ping
```

Response:

```json
{ "ok": true }
```

---

## 📦 Scripts (Root)

| Script                | Description                        |
| --------------------- | ---------------------------------- |
| `npm run server`      | Start backend only                 |
| `npm run client`      | Start frontend only                |
| `npm run dev`         | Start both concurrently            |
| `npm run install:all` | Install deps in backend & frontend |

---

## 📌 Notes

* Never commit `.env` (only keep `.env.example`).
* Extend this boilerplate with authentication, validations, etc. as needed.
* Designed for **quick project startup** 🚀.
