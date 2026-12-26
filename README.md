# NailTheory – Responsive Nail Salon Website with Authentication System

# Project Overview

NailTheory is a responsive nail salon website designed to showcase nail care services, nail art designs, and salon information. Customers can explore services, register, log in, and access protected pages.

The project also includes a secure authentication system with password hashing, JWT-based authentication, and session management.

# Project Objective

To develop a responsive nail salon website with a secure authentication system that allows customers to register, log in, and access protected website pages.

# Tech Stack

Frontend: HTML5

Styling: CSS3

Scripting: JavaScript

Icons: Font Awesome 6.7.2

Backend: Node.js and Express.js

Database: MySQL

Password Security: bcrypt

Authentication: JSON Web Token (JWT)

API Testing: VS Code REST Client

# Features Implemented

1. Responsive navigation bar with Font Awesome icons.
2. Home page with an attractive hero section.
3. About section introducing the salon.
4. Services section showcasing nail salon services.
5. Contact section with a contact form.
6. Booking page for appointments.
7. Mobile-friendly responsive layout.
8. Mocha Brown colour theme.
9. User registration with name, email, and password.
10. Password hashing using bcrypt.
11. Login system with credential validation.
12. JWT-based authentication using HTTP-only cookies.
13. Protected customer dashboard.
14. Protected booking page.
15. Logout functionality and session invalidation.
16. Duplicate registration prevention.
17. Input validation and error handling.

# Website Sections

1. Home
2. About
3. Services
4. Contact
5. Booking
6. Login
7. Registration
8. Customer Dashboard

# Services Included

1. Manicure
2. Nail Extensions
3. Nail Art
4. Gel Polish
5. Nail Care

# Authentication Workflow

1. Customer registers using name, email, and password.
2. Password is hashed using bcrypt and stored in MySQL.
3. Customer logs in using registered credentials.
4. Backend verifies the login details.
5. JWT token is generated and stored in an HTTP-only cookie.
6. Protected pages verify customer authentication.
7. Customer can log out, which invalidates the session.

# Database Details

Database Name: nailtheory_db

Table Name: users

Columns: id, username, email, password_hash, token_version, created_at.

# Setup and Run Instructions

# Prerequisites

Node.js and npm

MySQL Server and MySQL Workbench

Visual Studio Code

Live Server Extension


Open the project folder in Visual Studio Code.

# Step 1: Install Dependencies

Open the VS Code terminal using Command Prompt (CMD).

Run:

bash
npm install


# Step 2: Create MySQL Database

Open MySQL Workbench and execute:

sql
CREATE DATABASE nailtheory_db;

USE nailtheory_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    token_version INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


# Step 4: Configure Environment Variables

Create a .env file in the project root directory.

Add your MySQL password and a securely generated JWT secret.

env
DB_PASSWORD=tamanna@0830
JWT_SECRET=33ef39f1ebc31427121d3cfc058226329010d1b4bf95f8cc337b9386bcaedb2a
PORT=5001



# Step 5: Start the Backend Server

Run:

bash
npx nodemon backend/server.js


Backend URL: http://127.0.0.1:5001

## Folder Structure

responsive_company_website

backend

db.js

server.js

middleware

auth.js

routes

auth.js

database

images

screenshots

index.html

about.html

services.html

contact.html

booking.html

register.html

login.html

dashboard.html

style.css

script.js

api-test.http

package.json

package-lock.json

.env

.gitignore

# Step 6: Run the Frontend

1. Open `index.html` in Visual Studio Code.
2. Right-click and select Open with Live Server.
3. Explore the website using the navigation menu.
4. Register a new account and log in to access protected pages.

# API Endpoints

POST – /api/auth/register – Register a new customer.

POST – /api/auth/login – Customer login.

GET – /api/auth/me – Verify authentication and get profile.

POST – /api/auth/logout – Customer logout.

# Testing

1. Successful user registration.
2. Successful login with valid credentials.
3. Password hashing in the database.
4. Invalid login credentials rejected.
5. Duplicate registration prevented.
6. Protected dashboard access tested.
7. Dashboard access blocked after logout.
8. Booking page protection tested.
9. Successful logout and session invalidation.

# Screenshots

home.png

about.png

service.png

contact.png

booking.png

register.png

login.png

booking_dashboard.png

mobile_view.png

# Author

Tamanna Gajjam

B.Tech – Computer Science and Engineering