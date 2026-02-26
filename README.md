# 🎨 Knowledge Sharing Platform – Frontend

A React-based frontend application styled with Tailwind CSS that allows users to create, edit, and explore knowledge articles with AI-assisted writing support.

---

# Approach

## 🔹 Architecture Overview

Frontend architecture:

React Components
↓
Axios API Layer
↓
Express Backend

- React Router manages page navigation.
- Axios handles API communication.
- Interceptors manage token attachment and auto-logout.
- Tailwind CSS provides responsive UI styling.

---

## 🔹 Folder Structure

frontend/
│
├── src/
│ ├── components/
│ │ └── Navbar.js
│ │
│ ├── pages/
│ │ ├── Login.js
│ │ ├── Signup.js
│ │ ├── Home.js
│ │ ├── CreateArticle.js
│ │ ├── MyArticles.js
│ │ └── ArticleDetail.js
│ │
│ ├── services/
│ │ └── api.js # Axios config + interceptors
│ │
│ ├── App.js
│ └── index.js
├── package.json
└── package-lock.json

---

## 🔹 Key Design Decisions

- Used functional components with hooks.
- Implemented Axios request interceptor for JWT.
- Implemented response interceptor for auto-logout on 401.
- Used Tailwind CSS for clean Medium-style UI.
- Stored token in localStorage.
- Implemented automatic session expiration handling.

---

# AI Usage (Mandatory Section)

## 🔹 AI Tools Used

- ChatGPT
- GitHub Copilot
- Claude AI

---

## 🔹 Where AI Helped

- Suggested Tailwind UI structure.
- Helped implement Axios interceptors.
- Assisted with JWT expiry handling.
- Provided guidance on route protection.
- Helped refine article editing UI.
- Helped with API integration.
- Helped with authentication and authorization.
- Helped with error handling.

---

## 🔹 Manual Improvements

- Refined Tailwind styling manually.
- Improved layout responsiveness.
- Structured page components clearly.
- Cleaned up routing logic.

Example:

> Used ChatGPT for UI structure suggestions, then manually refined Tailwind classes and improved responsiveness.

---

# Setup Instructions

## 🔹 Prerequisites

- Node.js (v18+)
- Backend running on port 5000

---

## 🔹 Frontend Setup

```bash
cd frontend
npm install
npm start

## 🔹App runs at:
http://localhost:3000

## 🔹 Authentication Handling

-JWT token stored in localStorage.
-Axios attaches token automatically.
-If backend returns 401:
 --Token is removed.
 --User is redirected to login.
-Session expires after 15 minutes.

## 🔹 UI Features

-Medium-style clean design
-Article listing & search
-Create & edit articles
-AI Improve button
-Auto logout on token expiry
-Responsive layout

## 🔹 AI Feature

Mock AI assists writing by:
-Improving grammar
-Upgrading vocabulary
-Capitalizing sentences
-Enhancing tone
Architecture supports real AI API integration in future.
