Backend (Node.js + Express)

User registration & login with bcrypt password hashing

JWT authentication for protected routes

Role-based access control (user / admin)

CRUD APIs for “Task” entity

API versioning (/api/v1)

Centralized error handling

Input validation (express-validator)

Swagger API documentation




cd backend
npm install
npm install
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/taskdb
JWT_SECRET=SecretKey
JWT_EXPIRES=1d

npm run dev

POST http://localhost:4000/api/v1/auth/register
 POST http://localhost:4000/api/v1/auth/login

 Authorization: Bearer <token>


POST http://localhost:5000/api/v1/tasks
{
  "title": "Buy Groceries",
  "description": "Milk, Eggs, Bread"
}


