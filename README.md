# 📚 BookVault — Full-Stack Book Store Application

A premium full-stack bookstore application built with **Node.js**, **Express**, **MongoDB** (backend) and **React.js** with **Vite** (frontend). Features a stunning dark-themed UI with glassmorphism effects, smooth animations, and complete CRUD functionality.

---

## ✨ Features

### Backend
- RESTful API with Express.js
- Mongoose schema with comprehensive validation
- CRUD endpoints: `GET`, `POST`, `PUT`, `DELETE`
- Search (text index), genre filtering, sorting, and pagination
- Centralized error handling middleware
- Input validation with `express-validator`
- Structured JSON error responses

### Frontend
- Modern React with Vite (fast HMR)
- Responsive design (mobile, tablet, desktop)
- Dark theme with glassmorphism & gradient effects
- Debounced search, genre filtering, and sort controls
- Add / Edit books via modal form
- Delete with confirmation dialog
- Toast notifications for success/error feedback
- Skeleton loading indicators
- Paginated book grid

---

## 🛠️ Tech Stack

| Layer     | Technologies                                    |
|-----------|--------------------------------------------------|
| Backend   | Node.js, Express.js, MongoDB, Mongoose           |
| Frontend  | React 19, Vite, Vanilla CSS                      |
| Validation| express-validator (server), custom (client)       |
| Fonts     | Inter, Playfair Display (Google Fonts)            |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+
- **MongoDB** running locally (or a cloud URI)

### 1. Clone & Install

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure Environment

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bookstore
```

### 3. Seed the Database (optional)

```bash
cd backend
node seed.js
```

### 4. Start the Servers

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev
```

- Backend API: `http://localhost:5000/api/books`
- Frontend UI: `http://localhost:5173`

---

## 📁 Project Structure

```
Book Store/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   └── bookController.js     # CRUD logic
│   ├── middleware/
│   │   ├── errorHandler.js       # Centralized error handler
│   │   └── validators.js         # express-validator rules
│   ├── models/
│   │   └── Book.js               # Mongoose schema
│   ├── routes/
│   │   └── bookRoutes.js         # REST API routes
│   ├── .env                      # Environment variables
│   ├── seed.js                   # Sample data seeder
│   ├── server.js                 # Express entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BookCard.jsx
│   │   │   ├── BookFormModal.jsx
│   │   │   ├── ConfirmDialog.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Pagination.jsx
│   │   │   ├── ToastContainer.jsx
│   │   │   └── Toolbar.jsx
│   │   ├── hooks/
│   │   │   └── useToast.js
│   │   ├── services/
│   │   │   └── bookApi.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css             # Design system
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## 📡 API Endpoints

| Method   | Endpoint          | Description              |
|----------|-------------------|--------------------------|
| `GET`    | `/api/books`      | List all books (paginated, filterable) |
| `GET`    | `/api/books/:id`  | Get a single book        |
| `POST`   | `/api/books`      | Create a new book        |
| `PUT`    | `/api/books/:id`  | Update a book            |
| `DELETE` | `/api/books/:id`  | Delete a book            |
| `GET`    | `/api/health`     | Health check             |

### Query Parameters (GET /api/books)
- `search` — Full-text search on title, author, genre
- `genre` — Filter by genre (e.g., `Fiction`)
- `sort` — `price_asc`, `price_desc`, `title_asc`, `title_desc`, `rating`
- `page` — Page number (default: 1)
- `limit` — Items per page (default: 12)

---

## 📝 License

MIT
