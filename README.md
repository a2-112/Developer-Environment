# 🖥️ Developer Dashboard

A fully functional personal dashboard built with vanilla HTML, CSS and JavaScript. No frameworks, no libraries — just pure fundamentals.

---

## 📋 Features

### ✅ Today's Tasks
- Create, read, update and delete daily tasks
- Each task has a title, description and date
- Full edit functionality with form pre-population
- Data persists on page refresh

### 📝 Notes
- Create and manage personal notes
- Edit and delete notes
- Stores note title and body content
- Data persists on page refresh

### 🔖 Bookmarks
- Save links with a title and URL
- Duplicate URL prevention using JavaScript Sets
- URL validation — only valid http/https links accepted
- Clickable links open in a new tab
- Data persists on page refresh

### 📈 Learning Progress
- Track topics you are currently studying
- Visual progress bar showing completion percentage
- Increment and decrement completed steps with + / - buttons
- Steps cannot exceed total or go below zero
- Data persists on page refresh

### 🎯 Goals & Projects
- Create goals with a title, description and deadline
- Status tracking — Not Started, In Progress, Completed
- Color coded status badges — red, orange, green
- Update status directly from the goal card
- Data persists on page refresh

---

## 🛠️ Built With

- HTML5 — semantic structure
- CSS3 — custom properties, flexbox, media queries, animations
- Vanilla JavaScript — no frameworks

---

## 💡 JavaScript Concepts Used

| Concept | Where Used |
|---|---|
| DOM Manipulation | Rendering all sections dynamically |
| Classes | Dessert and ShoppingCart structure |
| CRUD Operations | Tasks, Notes, Bookmarks, Goals |
| localStorage | Persisting all data across sessions |
| Sets | Preventing duplicate bookmarks |
| Event Delegation | Handling dynamic button clicks |
| Array Methods | map, filter, find throughout |
| Form Validation | All input sections |
| crypto.randomUUID() | Generating unique IDs |
| Math.max / Math.min | Clamping progress steps |
| Ternary Operators | Status badge colors |
| Template Literals | Dynamic HTML rendering |
| Media Queries | Responsive mobile and desktop layout |

---

## 🚀 Getting Started

### Clone the repository
```bash
git clone https://github.com/a2-112/Developer-Environment.git
```

### Open in browser
```bash
cd developer-dashboard
open index.html
```

No installation or build step required.

---

## 📁 Project Structure

```
Developer Environment/
├── index.html
├── style.css
└── script.js
```

---

## 📱 Responsive Design

- Mobile first approach
- Sidebar collapses to a horizontal nav on small screens
- Full sidebar layout on screens wider than 768px

---

## 🎨 Color Palette

| Name | Hex |
|---|---|
| Dark Wine | #6f1d1b |
| Camel | #bb9457 |
| Dark Coffee | #432818 |
| Chocolate Brown | #99582a |
| Light Apricot | #ffe6a7 |

---

## 👨‍💻 Author

Built from scratch as a portfolio project to consolidate JavaScript fundamentals including DOM manipulation, CRUD, localStorage, Sets, Maps, event delegation, form validation and responsive CSS.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
