# Student CRUD API (GET, PUT, DELETE)

A beginner-friendly REST API using Node.js, Express.js, MongoDB and Mongoose. This project implements the three requested operations: GET, PUT and DELETE.

## Requirements
- Node.js and npm
- MongoDB running locally, or a MongoDB Atlas connection string
- Postman (to test endpoints)

## Setup
1. Extract this ZIP and open the project folder in VS Code.
2. Open a terminal in the project folder and run:
   ```bash
   npm install
   ```
3. Copy `.env.example` to a new file named `.env`.
4. Ensure MongoDB is running. The default connection is `mongodb://127.0.0.1:27017/student_api_db`.
5. Add example records:
   ```bash
   npm run seed
   ```
   **Note:** The seed script clears existing students in this database before inserting its three sample records.
6. Start the API:
   ```bash
   npm start
   ```
   Server address: `http://localhost:3000`

## API Endpoints

### 1. GET all students
- Method: `GET`
- URL: `http://localhost:3000/api/students`
- Postman: choose GET and click Send.

Example response:
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "MongoDB-generated-id",
      "name": "Arun Kumar",
      "email": "arun@example.com",
      "department": "CSE",
      "year": 2
    }
  ]
}
```

### 2. PUT update a student
- Method: `PUT`
- URL: `http://localhost:3000/api/students/STUDENT_ID`
- Replace `STUDENT_ID` with an `_id` copied from the GET response.
- In Postman select Body → raw → JSON, and send:
```json
{
  "name": "Arun Kumar Updated",
  "department": "AI&DS",
  "year": 3
}
```
You can update one or more allowed fields: `name`, `email`, `department`, `year`.

Example response:
```json
{
  "success": true,
  "message": "Student updated successfully",
  "data": {
    "_id": "MongoDB-generated-id",
    "name": "Arun Kumar Updated",
    "email": "arun@example.com",
    "department": "AI&DS",
    "year": 3
  }
}
```

### 3. DELETE a student
- Method: `DELETE`
- URL: `http://localhost:3000/api/students/STUDENT_ID`
- Replace `STUDENT_ID` with the student's `_id` from GET.
- No request body is needed.

Example response:
```json
{
  "success": true,
  "message": "Student deleted successfully",
  "data": {
    "_id": "MongoDB-generated-id",
    "name": "Arun Kumar"
  }
}
```

## Status codes
- `200`: Request succeeded
- `400`: Invalid ID, invalid input, or no update fields supplied
- `404`: Student record not found
- `500`: Server/database error

## Folder structure
```
student-crud-api/
├── config/
│   └── db.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── package.json
├── seed.js
├── server.js
└── README.md
```
