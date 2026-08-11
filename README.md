# AI Blogging Platform 🚀

An AI-powered full-stack blogging platform built with **React.js, Tailwind CSS, Node.js, Express.js, and MongoDB**. The platform allows users to create and manage blogs, interact through comments, likes, and bookmarks, and enhance their content using **three working AI-powered features**.

The application also includes an **Admin Dashboard** for managing blogs, comments, users, and platform activities.

## 🌟 Features

### 🔐 User Authentication & Authorization
- User Registration and Login
- JWT-based authentication
- Password encryption using bcrypt
- Protected routes
- Role-based access control
- User-specific dashboard
- Secure API access

### 📝 USER Blog Management
- Create, edit, and delete blogs
- Publish and manage blog content
- View blog details
- Search blogs
- Filter blogs by category
- View related blogs
- Manage personal blog posts

### 📊 USER Dashboard Statistics
- Total Blogs
- Total Comments
- View blog details
- Blogs Activity
- CRUD Opertion
- Total number of views
- Manage personal blog posts

## 🤖 AI-Powered Features

The platform currently includes **three working AI features**:

### 1. ✨ AI Blog Content Generator
Generates blog content using AI based on the user's topic or prompt.

### 2. 📝 AI Grammar Checker
Analyzes blog content and identifies grammar-related issues to improve grammar, sentence structure, and writing clarity.

### 3. 🚀 AI Content Improver
Improves existing blog content using AI to make it more readable, professional, engaging, and better structured.

## 👨‍💼 Admin Dashboard

The platform includes an **Admin Dashboard** for managing and monitoring the blogging platform.

Admin functionalities include:
- Admin authentication
- Admin dashboard
- View platform statistics
- Manage blogs
- View all blogs
- Manage comments
- Approve comments
- Delete comments
- View users
- Monitor platform activity
- Manage blog-related content

### 📊 Dashboard Statistics
- Total Blogs
- Published Blogs
- Total Comments
- Registered Users
- Blog activity

## 💬 User Interaction
- ❤️ Like functionality
- 🔖 Bookmark functionality
- 💬 Comments
- Blog views
- Search
- Category filtering

## 🔎 Search & Filtering
- Blog search
- Category-based filtering
- Related blog suggestions

Supported categories include:
- Technology
- Startup
- Lifestyle
- Finance
- AI

## 🛠 Tech Stack

### Frontend
- React.js
- Tailwind CSS
- React Router
- Axios
- Vite

### Backend
- Node.js
- Express.js
- REST APIs

### Database
- MongoDB
- Mongoose

### Authentication & Security
- JWT
- bcrypt
- Protected routes
- Role-based authorization

### AI
- Gemini API

### Development Tools
- Git
- GitHub
- Postman
- VS Code

## 📂 Project Structure

```text
AI-Blogging-Platform/
│
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/ai-blogging-platform.git
```

### 2. Navigate to the project
```bash
cd ai-blogging-platform
```

### 3. Install frontend dependencies
```bash
cd client
npm install
```

### 4. Start the frontend
```bash
npm run dev
```

### 5. Install backend dependencies
Open another terminal:
```bash
cd server
npm install
```

### 6. Start the backend
```bash
npm start
```

## 🔑 Environment Variables

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

**Important:** Never upload your `.env` file or API keys to GitHub.

## 🔄 Application Flow

```text
User
 │
 ├── Register / Login
 ├── Browse Blogs
 ├── Search / Filter
 ├── Read Blog
 ├── Like / Bookmark
 ├── Add Comment
 └── Create Blog
       │
       ├── AI Content Generator
       ├── AI Grammar Checker
       └── AI Content Improver

Admin
 │
 ├── Admin Login
 ├── Dashboard
 ├── Manage Blogs
 ├── Manage Comments
 │     ├── Approve
 │     └── Delete
 └── Monitor Platform
```

## 📌 Key Functionalities

| Feature | Status |
|---|---|
| User Registration/Login | ✅ |
| JWT Authentication | ✅ |
| Protected Routes | ✅ |
| Role-Based Access | ✅ |
| Blog CRUD | ✅ |
| Blog Search | ✅ |
| Category Filtering | ✅ |
| Comments | ✅ |
| Comment Approval | ✅ |
| Likes | ✅ |
| Bookmarks | ✅ |
| Dashboard | ✅ |
| Admin Dashboard | ✅ |
| Blog Management | ✅ |
| Comment Management | ✅ |
| AI Blog Generation | ✅ |
| AI Grammar Checker | ✅ |
| AI Content Improver | ✅ |
| MongoDB Integration | ✅ |
| REST APIs | ✅ |

## 🎯 What I Learned

- Full-stack web development
- React.js application development
- REST API development
- Node.js and Express.js
- MongoDB and Mongoose
- JWT authentication
- Role-based authorization
- Admin dashboard development
- CRUD operations
- API integration
- AI API integration
- Secure backend development
- Frontend-backend integration
- Git and GitHub


## 👨‍💻 Author

**Nikita Chavan**

Computer Engineering Student | Full Stack Developer

**Technologies:** React.js | Node.js | Express.js | MongoDB | JavaScript | AI

- GitHub: **https://github.com/nikitachavan24**
- LinkedIn: **https://www.linkedin.com/in/nikita-chavan-b79b77336**
