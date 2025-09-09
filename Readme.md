# 🚢 Ship API

A simple REST API built with Node.js/Express for managing ships. Includes JWT authentication for protected routes and Postman collection for testing.

# 📌 Features

## CRUD operations for ships:

GET /ships → Fetch all ships (public)

POST /ships → Add a ship (protected)

GET /ships/:id → Fetch a ship by ID (public)

PUT /ships/:id → Update ship details (protected)

DELETE /ships/:id → Delete a ship (protected)

## Input validation (express-validator)

JWT authentication for POST, PUT, DELETE

Postman Collection with test cases

## ⚙️ Setup Instructions
1. Clone Repository
git clone (https://github.com/Vish-bit/RESTful-APIs.git)
cd ship-api

2. Install Dependencies
npm install

3. Run the Server
npm start


Server will run at:

http://localhost:5000

## 🔑 Authentication
Login

Endpoint: POST /login

Body:

{
  "username": "admin",
  "password": "password123"
}


Response:

{
  "token": "<JWT_TOKEN>"
}


Use this token in the Authorization header for protected routes:

Authorization: Bearer <JWT_TOKEN>

## 📡 API Endpoints
1. Get all ships
GET /ships

Response: 200 OK

2. Add a ship (protected)
POST /ships
Authorization: Bearer <token>

Body:

{
  "name": "Titanic",
  "email": "captain@sea.com"
}

Response: 201 Created

3. Get ship by ID
GET /ships/1

Response: 200 OK or 404 Not Found

4. Update a ship (protected)
PUT /ships/1
Authorization: Bearer <token>

Body:

{
  "name": "Updated Titanic"
}

Response: 200 OK

5. Delete a ship (protected)
DELETE /ships/1
Authorization: Bearer <token>

Response: 200 OK

## 🧪 Postman Collection
Exported Collection

Postman Public Collection Link - https://vishakhamore-3338098.postman.co/workspace/Vishakha-More's-Workspace~c8522ca2-e2de-4452-82d2-6d9b9f68c79e/collection/46719125-23aa7ec2-2d16-49d3-9ea7-529cf91fb115?action=share&creator=46719125

This collection contains:

1. All CRUD requests

2. Authenticated requests (with Bearer Token)

3. Tests for success and failure cases