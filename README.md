# 🚀 Personal Notes & Bookmark Manager

A full-stack web application to manage **personal notes and bookmarks** with search, tags, and favorites. Built using **Node.js, Express, MongoDB, Next.js, and Tailwind CSS**.

---

## 📌 Features

### Notes

* Create, read, update, delete notes
* Add tags to notes
* Search notes by text or tags

### Bookmarks

* Create, read, update, delete bookmarks
* Save URL, title, description, and tags
* 🔥 Auto-fetch title from URL if left empty (bonus)
* Search & filter bookmarks

### UI

* Responsive design using Tailwind CSS
* Clean and simple layout

---

## 🛠 Tech Stack

**Backend**

* Node.js
* Express.js
* MongoDB + Mongoose

**Frontend**

* Next.js (React)
* Tailwind CSS

---

## 📂 Project Structure

```
personal-notes-bookmarks/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── config/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── pages/
│   │   ├── index.js
│   │   ├── notes.js
│   │   └── bookmarks.js
│   ├── styles/
│   │   └── globals.css
│   └── package.json
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone <repo-url>
cd personal-notes-bookmarks
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/personal_notes_bookmarks
```

Run backend:

```bash
npm run dev
```

Backend runs on: **[http://localhost:5000](http://localhost:5000)**

---

### 3️⃣ Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

Frontend runs on: **[http://localhost:3000](http://localhost:3000)**

---

## 🔗 API Endpoints

### Notes API

* `POST /api/notes`
* `GET /api/notes`
* `GET /api/notes/:id`
* `PUT /api/notes/:id`
* `DELETE /api/notes/:id`

### Bookmarks API

* `POST /api/bookmarks`
* `GET /api/bookmarks`
* `GET /api/bookmarks/:id`
* `PUT /api/bookmarks/:id`
* `DELETE /api/bookmarks/:id`

---

## 🧪 Sample Request (POST Note)

```json
{
  "title": "React Basics",
  "content": "Hooks and components",
  "tags": ["react", "frontend"]
}
```

---

## 🏆 Bonus Features Implemented

* Auto-fetch bookmark title from URL
* Search & filter support
* Clean error handling

---

## 📊 Skills Demonstrated

* REST API design
* MongoDB data modeling
* Frontend-backend integration
* React state management
* Tailwind CSS UI
* Real-world project structure

---

## ✅ Status

✔ Backend complete
✔ Frontend complete
✔ Bonus implemented
✔ Submission ready

---

### 👨‍💻 Author

**Srishanth Reddy**

---

✨ Ready for submission. Good luck!
