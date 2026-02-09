# React JS PR 4 – Bootstrap Integration (Vite)

This project is a **React.js application built with Vite** where a **Bootstrap template** is integrated properly.
The Bootstrap assets (CSS, JS, vendor files) are placed inside the **public/assets** folder.

---

## 📁 Project Structure

```
REACT JS PR 4 INTEGRATE BOOTSTRAP
│
├── node_modules/
├── public/
│   ├── assets/
│   │   ├── css/
│   │   ├── img/
│   │   ├── js/
│   │   ├── scss/
│   │   └── vendor/
│   └── vite.svg
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.jsx
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── README.md
├── vite.config.js
└── yarn.lock
```

---

## 🚀 Technologies Used

- React JS
- Vite
- Bootstrap 5
- HTML5
- CSS3
- JavaScript

---

## ⚙️ How Bootstrap is Integrated

Bootstrap files are placed in:
```
public/assets/
```
and linked directly in **index.html**.

### Example:
```html
<!-- Bootstrap CSS -->
<link rel="stylesheet" href="/assets/css/bootstrap.min.css" />

<!-- Bootstrap JS -->
<script src="/assets/js/bootstrap.bundle.min.js"></script>
```

---

## ▶️ How to Run the Project

### 1️⃣ Install dependencies
```bash
npm install
```
or
```bash
yarn
```

### 2️⃣ Start development server
```bash
npm run dev
```
or
```bash
yarn dev
```

### 3️⃣ Open in browser
```
http://localhost:5173
```

---

## 📌 Notes

- Do **not import Bootstrap CSS/JS inside App.jsx** if using it from `public`.
- All static files inside `public` can be accessed directly using `/assets/...`.
- Best practice for integrating ready-made Bootstrap templates with React.

---

## ✨ Author

**Drashti Bilimoria**

---
