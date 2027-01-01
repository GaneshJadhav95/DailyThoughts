# 💭 Daily Thoughts

**Daily Thoughts** is a full-stack web application that allows users to record their daily thoughts, manage personal notes, track tasks, and maintain their personal profiles.

The application includes user authentication, thought management, task management, and a separate admin dashboard.

## 🚀 Tech Stack

### Frontend
- React.js 18
- JavaScript
- Tailwind CSS
- Vite
- React Router
- Axios

### Backend
- Node.js
- Express.js 5
- REST API
- JWT Authentication
- bcrypt
- Joi Validation
- Multer

### Database
- MySQL
- mysql2

## ✨ Features

### 👤 User Features
- User registration and login.
- JWT-based authentication.
- Create and manage personal thoughts.
- Add moods to thoughts.
- Pin and unpin important thoughts.
- Delete thoughts.
- Create and manage daily tasks.
- Update task status.
- Set task due dates.
- View personal profile.
- Update profile information.
- Upload profile pictures.
- View thought count and task statistics.
- Light and dark theme support.

### 🔐 Admin Features
- Separate admin login.
- Protected admin dashboard.
- View total registered users.
- View registered user information.
- Search registered users.
- View user profile pictures.

## 📂 Project Structure

```text
daily-thoughts/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   │
│   ├── src/
│   │   ├── app.js
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── env.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── admin-controller.js
│   │   │   └── auth-controller.js
│   │   │
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── validators/
│   │
│   └── uploads/
│       └── profile-pictures/
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   │
│   └── src/
│       ├── api/
│       ├── assets/
│       ├── components/
│       ├── config/
│       ├── context/
│       ├── hooks/
│       ├── pages/
│       ├── styles/
│       └── utils/
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/GaneshJadhav95/daily-thoughts.git
```

### 2. Navigate to Project

```bash
cd daily-thoughts
```

### 3. Setup Backend

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=daily_thoughts

JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1h
```

### 5. Setup MySQL Database

Create a database in MySQL:

```sql
CREATE DATABASE daily_thoughts;
```

Configure the database connection using your environment variables.

The application uses the following tables:

- users
- admins
- notes
- tasks

Make sure the required tables and columns are created before running the application.

### 6. Start Backend Server

```bash
node server.js
```

Backend URL:

```text
http://localhost:3000
```

### 7. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

### 8. Start Frontend

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 🔗 API Documentation

All API routes use the `/api` prefix.

### Authentication & User

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | User login |
| GET | `/auth/profile` | Get user profile |
| PUT | `/auth/profile` | Update user profile |

### Thoughts Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/thoughts` | Create thought |
| GET | `/auth/thoughts` | Get user thoughts |
| PATCH | `/auth/thoughts/:thoughtId/pin` | Pin/unpin thought |
| DELETE | `/auth/thoughts/:thoughtId` | Delete thought |

### Tasks Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/tasks` | Create task |
| GET | `/auth/tasks` | Get user tasks |
| PATCH | `/auth/tasks/:taskId/status` | Update task status |
| DELETE | `/auth/tasks/:taskId` | Delete task |

### Admin

| Method | Endpoint | Description |
|---|---|---|
| POST | `/admin/login` | Admin login |
| GET | `/admin/dashboard` | Dashboard statistics |
| GET | `/admin/users` | Get registered users |

## 🔒 Security

- JWT-based authentication.
- Password hashing using bcrypt.
- Request validation using Joi.
- Protected user and admin routes.
- User-specific data access.
- File upload validation.
- Environment variables for sensitive configuration.

## 🎯 Project Objective

The main objective of Daily Thoughts is to develop a practical full-stack application while implementing modern frontend development, REST API development, database management, authentication, and backend architecture.

This project helped strengthen my understanding of full-stack web development and real-world application development.

## 👨‍💻 Developer

**Ganesh Jadhav**

- GitHub: [GaneshJadhav95](https://github.com/GaneshJadhav95)

---

⭐ If you like this project, don't forget to give it a star!
