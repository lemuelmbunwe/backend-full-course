# Backend Full Course Project

This repository contains the projects and exercises from a comprehensive backend development course, covering various concepts and technologies.

## Chapter 3: Todo App with Authentication

A full-stack todo application with user authentication, built using Node.js, Express, and SQLite.

### Features

- **User Authentication**: Register and login with JWT tokens
- **Todo Management**: Create, read, update, and delete todos
- **Password Security**: Bcrypt password hashing
- **Database**: SQLite database with user and todo tables
- **REST API**: Clean RESTful endpoints for authentication and todos

### Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Frontend**: HTML, CSS, JavaScript

### Project Structure

```
chapter_3/
├── src/
│   ├── routes/
│   │   ├── authRoutes.js      # Authentication endpoints
│   │   └── todoRoutes.js      # Todo CRUD endpoints
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT verification middleware
│   ├── db.js                  # Database connection
│   └── server.js              # Main server file
├── public/                    # Frontend files
├── package.json
└── README.md
```

### API Endpoints

#### Authentication

- `POST /auth/register` - User registration
- `POST /auth/login` - User login

#### Todos

- `GET /todos` - Get all todos for authenticated user
- `POST /todos` - Create a new todo
- `PUT /todos/:id` - Update a todo
- `DELETE /todos/:id` - Delete a todo

### Setup Instructions

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd chapter_3
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:

   ```env
   JWT_SECRET=your_jwt_secret_here
   PORT=3000
   ```

4. **Run the application**

   ```bash
   npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - API: http://localhost:3000/api

### Database Schema

#### Users Table

- `id` (INTEGER, PRIMARY KEY)
- `username` (TEXT, UNIQUE)
- `password` (TEXT, hashed)

#### Todos Table

- `id` (INTEGER, PRIMARY KEY)
- `user_id` (INTEGER, FOREIGN KEY)
- `task` (TEXT)
- `completed` (BOOLEAN, DEFAULT FALSE)

### Security Features

- Password hashing using bcrypt
- JWT token-based authentication
- Protected routes using middleware
- Input validation and sanitization

### Learning Objectives

This project demonstrates:

- RESTful API design
- User authentication and authorization
- Database design and relationships
- Middleware implementation
- Security best practices
- Frontend-backend integration

## Other Chapters

- **Chapter 1**: Basic Node.js concepts
- **Chapter 2**: Express.js fundamentals
- **Chapter 3**: Full-stack application with authentication

## Contributing

This is a learning project. Feel free to explore the code and use it as a reference for your own projects.

## License

This project is for educational purposes.
