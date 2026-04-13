# Student Management System — Backend

A full-featured REST API built with **Node.js**, **Express**, and **MongoDB** (Mongoose).

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

### 3. Run the server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

---

## 📁 Project Structure

```
student-management-backend/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   ├── authController.js
│   ├── studentController.js
│   ├── courseController.js
│   ├── gradeController.js
│   └── attendanceController.js
├── middleware/
│   └── auth.js                # JWT protect + role authorize
├── models/
│   ├── User.js
│   ├── Student.js
│   ├── Course.js
│   ├── Grade.js
│   └── Attendance.js
├── routes/
│   ├── authRoutes.js
│   ├── studentRoutes.js
│   ├── courseRoutes.js
│   ├── gradeRoutes.js
│   └── attendanceRoutes.js
├── .env.example
├── package.json
└── server.js
```

---

## 🔐 Auth Roles
| Role      | Permissions                              |
|-----------|------------------------------------------|
| `admin`   | Full access to all resources             |
| `teacher` | Create/update students, grades, attendance |
| `student` | Read-only on own data                    |

---

## 📡 API Endpoints

### Auth — `/api/auth`
| Method | Endpoint              | Access  | Description          |
|--------|-----------------------|---------|----------------------|
| POST   | `/register`           | Public  | Register a new user  |
| POST   | `/login`              | Public  | Login & get token    |
| GET    | `/me`                 | Private | Get logged-in user   |
| PUT    | `/change-password`    | Private | Change password      |

### Students — `/api/students`
| Method | Endpoint              | Access         | Description              |
|--------|-----------------------|----------------|--------------------------|
| GET    | `/`                   | Private        | List all (search, filter, paginate) |
| POST   | `/`                   | Admin/Teacher  | Create student           |
| GET    | `/:id`                | Private        | Get student by ID        |
| PUT    | `/:id`                | Admin/Teacher  | Update student           |
| DELETE | `/:id`                | Admin          | Delete student           |
| PUT    | `/:id/enroll`         | Admin/Teacher  | Enroll student in course |

### Courses — `/api/courses`
| Method | Endpoint              | Access         | Description              |
|--------|-----------------------|----------------|--------------------------|
| GET    | `/`                   | Private        | List all courses         |
| POST   | `/`                   | Admin          | Create course            |
| GET    | `/:id`                | Private        | Get course by ID         |
| PUT    | `/:id`                | Admin/Teacher  | Update course            |
| DELETE | `/:id`                | Admin          | Deactivate course        |
| GET    | `/:id/students`       | Private        | Get enrolled students    |

### Grades — `/api/grades`
| Method | Endpoint              | Access         | Description              |
|--------|-----------------------|----------------|--------------------------|
| GET    | `/`                   | Private        | Get grades (filterable)  |
| POST   | `/`                   | Admin/Teacher  | Add or update grade      |
| DELETE | `/:id`                | Admin/Teacher  | Delete grade             |
| GET    | `/gpa/:studentId`     | Private        | Get student GPA          |

### Attendance — `/api/attendance`
| Method | Endpoint                         | Access        | Description              |
|--------|----------------------------------|---------------|--------------------------|
| GET    | `/`                              | Private       | Get records (filterable) |
| POST   | `/`                              | Admin/Teacher | Mark single attendance   |
| POST   | `/bulk`                          | Admin/Teacher | Bulk mark attendance     |
| GET    | `/summary/:studentId/:courseId`  | Private       | Attendance % summary     |

---

## 🧮 Grade Calculation

Grades are auto-calculated on save:

| Marks  | Grade | Points |
|--------|-------|--------|
| 90–100 | A+    | 4.0    |
| 80–89  | A     | 3.7    |
| 70–79  | B     | 3.0    |
| 60–69  | C     | 2.0    |
| 50–59  | D     | 1.0    |
| < 50   | F     | 0.0    |

Weightage: Assignment 20% · Midterm 30% · Final 50%

---

## 🛠 Tech Stack
- **Node.js** + **Express**
- **MongoDB** + **Mongoose**
- **JWT** for authentication
- **bcryptjs** for password hashing
