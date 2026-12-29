# 💻 Blogging Platform

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Appwrite](https://img.shields.io/badge/Appwrite-F02E65?style=flat-square&logo=appwrite&logoColor=white)


A modern **Full Stack Blogging Platform** built with **React + Vite** and powered by **Appwrite** as the **Backend-as-a-Service (BaaS)**. This project allows users to create, manage, and explore blog posts with secure authentication, rich text editing, image uploads, and a responsive user interface.

**Live demo:** https://blogging-platform-brown.vercel.app

---

## 📖 Overview

This project was built to gain hands-on experience with real-world React application development. It demonstrates how to integrate a modern frontend with a backend service while implementing authentication, CRUD operations, protected routes, and file storage.

---

## ✨ Features

- 🔐 User Authentication (Sign Up & Login)
- 📝 Create, Read, Update, and Delete (CRUD) Blog Posts
- ✍️ Rich Text Editor (TinyMCE)
- 🖼️ Featured Image Upload
- 🔗 Automatic Slug Generation
- 🛡️ Protected Routes
- ☁️ Appwrite Database Integration
- 📂 Appwrite File Storage
- ⚡ Responsive User Interface

---

## 🛠️ Tech Stack

### Frontend

- React
- Vite
- React Router DOM
- Redux Toolkit
- React Redux
- React Hook Form
- Tailwind CSS
- TinyMCE Editor

### Backend (BaaS)

- Appwrite
  - Authentication
  - Database
  - Storage

---

## 📂 Project Structure

```
src/
│
├── appwrite/
│   ├── auth.js
│   └── configure.js
│
├── components/
│   ├── Header/
│   ├── Footer/
│   ├── post-form/
│   ├── AuthLayout.jsx
│   ├── Button.jsx
│   ├── Select.jsx
│   └── index.js
│
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── AddPost.jsx
│   ├── EditPost.jsx
│   ├── AllPosts.jsx
│   └── Post.jsx
│
├── store/
│
├── App.jsx
└── main.jsx
```

---

## 🔑 Key Functionalities

### Authentication

- User Registration
- User Login
- User Logout
- Protected Routes

### Blog Management

- Create Blog
- Edit Blog
- Delete Blog
- View All Blogs
- View Single Blog

### Rich Content

- Rich Text Editor
- Featured Image Upload
- Automatic Slug Generation

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Daimx1214/Blogging_platform.git
```

### Navigate into Project

```bash
cd Blogging_platform
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

---

## 🔧 Environment Variables

Create a `.env` file in the root directory and add:

```env
VITE_APPWRITE_URL=YOUR_APPWRITE_ENDPOINT
VITE_APPWRITE_PROJECT_ID=YOUR_PROJECT_ID
VITE_APPWRITE_DATABASE_ID=YOUR_DATABASE_ID
VITE_APPWRITE_COLLECTION_ID=YOUR_COLLECTION_ID
VITE_APPWRITE_BUCKET_ID=YOUR_BUCKET_ID
```

---


## 📚 What I Learned

- Building a production-style React application
- Managing application state using Redux Toolkit
- Form handling with React Hook Form
- Authentication using Appwrite
- File uploads with Appwrite Storage
- CRUD operations using Appwrite Database
- Protected Routing
- Component Reusability
- Clean Folder Structure
- Working with Rich Text Editors

---

## 🚀 Future Improvements

- ❤️ Like & Bookmark Posts
- 💬 Comments System
- 🔍 Search Functionality
- 🏷️ Categories & Tags
- 🌙 Dark Mode
- 👤 User Profiles
- 📈 Dashboard Analytics

---

## Author / Connect

**Daim Ali** — Full Stack Developer (React, Node.js, ASP.NET Core, WordPress & SEO)

- Portfolio: https://daim-portfolio-wine.vercel.app
- GitHub: https://github.com/Daimx1214
- LinkedIn: https://www.linkedin.com/in/daimx1214
- Fiverr: https://www.fiverr.com/daimx1214
- Email: daimx1214@gmail.com

---

## ⭐ Support

If you like this project, don't forget to **⭐ Star** the repository.

---
