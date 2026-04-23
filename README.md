# 🚀 Employee CRUD API (Node.js + MySQL)

A clean and scalable **RESTful API** for managing employee data, built with **Node.js**, **Express**, and **MySQL**. Designed with a modular structure and ready for real-world backend applications.

---

## 📌 Project Overview

This project provides a complete backend solution for handling employee records with full **CRUD operations**. It follows a structured architecture (routes → controllers → models → config) and supports environment-based configuration for flexibility across development and production.

---

## ✨ Features

* ✅ Create, Read, Update, Delete (CRUD) employee records
* 🗄️ MySQL database integration
* ⚡ RESTful API design
* 🌐 CORS enabled
* 🔐 Environment variable configuration (.env support)
* 🧩 Modular and scalable folder structure

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MySQL
* **ORM:** Sequelize
* **Other Tools:** dotenv, nodemon, body-parser

---

## 📁 Project Structure

```
node-crud-api/
│── config/
│   └── db.js
│── controllers/
│   └── employee.controller.js
│── models/
│   └── employee.model.js
│── routes/
│   └── employee.routes.js
│── schema.sql
│── .env
│── app.js
│── package.json
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/jatinchavda/node-crud-api.git
cd node-crud-api
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Configure Database

* Create a MySQL database
* Import schema:

```bash
mysql -u your_username -p < schema.sql
```

---

### 4️⃣ Environment Variables

Create a `.env` file in the root directory:

```
PORT=3000

DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=employee_db
DB_PORT=3306
```

---

## ▶️ Running the Application

### Start Server

```bash
npm start
```

### Development Mode (Auto Reload)

```bash
npm run dev
```

📍 Server runs at:

```
http://localhost:3000
```

---

## 📡 API Endpoints

### 🔹 Get All Employees

```
GET /api/employees
```

### 🔹 Get Employee by ID

```
GET /api/employees/:id
```

### 🔹 Create Employee

```
POST /api/employees
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "position": "Software Engineer"
}
```

### 🔹 Update Employee

```
PUT /api/employees/:id
```

### 🔹 Delete Employee

```
DELETE /api/employees/:id
```

---

## 📦 Response Format

* ✅ Success: Returns JSON data
* ❌ Error: Returns JSON with message + HTTP status code

Example:

```json
{
  "message": "Employee created successfully"
}
```

---

## 🧪 Testing

You can test APIs using:

* Postman
* Thunder Client (VS Code)
* curl

### Example:

```bash
curl http://localhost:3000/api/employees
```

---

## ⚠️ Troubleshooting

| Issue                     | Solution                                 |
| ------------------------- | ---------------------------------------- |
| Database connection error | Check MySQL service & `.env` credentials |
| Port already in use       | Change PORT or stop existing process     |
| CORS error                | Ensure CORS middleware is enabled        |

---

## 🔮 Future Improvements

* 🔐 JWT Authentication & Authorization
* 📄 Pagination & Filtering
* ✅ Request Validation (Joi / express-validator)
* 📊 Logging & Monitoring
* 🐳 Docker Support

---

## 👨‍💻 Author

**Jatin Chavda**
GitHub: https://github.com/jatinchavda

---

## 📄 License

This project is licensed under the **ISC License**.

---

## ⭐ Support

If you find this project useful, consider giving it a ⭐ on GitHub!

---
