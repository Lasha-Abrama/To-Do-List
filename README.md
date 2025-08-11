# Permalist – PostgreSQL To-Do List App

A simple and persistent **To-Do List** application built with **Node.js**, **Express**, **PostgreSQL**, and **EJS** templating.  
Tasks are stored in a PostgreSQL database so they remain saved even after restarting the server.

---

## ✨ Features

- 📌 **Add Items** – Quickly add new tasks to your list.
- ✏️ **Edit Items** – Update task titles in place.
- ✅ **Delete Items** – Remove tasks by checking their checkbox.
- 💾 **Persistent Storage** – All tasks are stored in PostgreSQL.
- 🎨 **Clean UI** – Simple, minimal, and responsive layout with EJS templates.

---

## 🛠 Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend:** EJS (Embedded JavaScript Templates)
- **Database:** PostgreSQL
- **Middleware:** body-parser
- **Styling:** CSS (stored in `/public`)

---

## 📂 Project Structure

.
├── index.js # Main server file
├── public/ # Static assets (CSS, icons, etc.)
│ └── styles.css
├── views/
│ ├── index.ejs # Main view
│ └── partials/ # Header & footer
├── package.json
└── README.md

2️⃣ Install dependencies
npm install

5️⃣ Run the application
node index.js

Server will run at: http://localhost:3000
