# MyBlog - Beginner-Friendly Blog Project

A simple blog application built with Node.js, Express, MongoDB, EJS, JWT, and Cookies.

---

## Features

- User Registration and Login
- JWT Authentication stored in Cookies
- Role-Based Access Control (admin / user)
- Create, Read, Update, Delete Articles
- Comment System
- My Articles (user-specific)
- Mongoose Population (show author name and commenter name)
- Responsive, stylish theme (no Bootstrap, pure CSS)
- Navbar shows different links for logged-in/logged-out users

---

## Technologies Used

| Technology   | Purpose                              |
|--------------|--------------------------------------|
| Node.js      | JavaScript runtime                   |
| Express.js   | Web server/framework                 |
| MongoDB      | NoSQL database                       |
| Mongoose     | MongoDB object modeling              |
| EJS          | HTML templates                       |
| JWT          | Authentication tokens                |
| bcryptjs     | Password hashing                     |
| cookie-parser| Reading/writing cookies              |
| dotenv       | Environment variables                |
| body-parser  | Parsing form data                    |

---

## Folder Structure

```
blog-project/
|
|-- controllers/
|   |-- authController.js       (register, login, logout)
|   |-- articleController.js    (CRUD for articles)
|   |-- commentController.js    (add comments)
|
|-- middleware/
|   |-- authMiddleware.js       (check if logged in via JWT)
|   |-- roleMiddleware.js       (check user role)
|
|-- models/
|   |-- User.js                 (User schema)
|   |-- Article.js              (Article schema)
|   |-- Comment.js              (Comment schema)
|
|-- routes/
|   |-- authRoutes.js           (auth routes)
|   |-- articleRoutes.js        (article routes)
|   |-- commentRoutes.js        (comment routes)
|
|-- views/
|   |-- partials/
|   |   |-- navbar.ejs          (navigation bar)
|   |-- articleList.ejs
|   |-- myArticles.ejs
|   |-- articleForm.ejs
|   |-- articleItem.ejs
|   |-- login.ejs
|   |-- register.ejs
|
|-- public/
|   |-- css/
|       |-- style.css
|
|-- .env                        (your actual env - NOT uploaded to GitHub)
|-- .env.example                (example env file - safe to share)
|-- server.js                   (main entry point)
|-- package.json
```

---

## Installation Steps

1. Clone or download this project

2. Open terminal in the project folder

3. Install dependencies:
   ```
   npm install
   ```

4. Set up your .env file (see below)

5. Make sure MongoDB is running

6. Start the server:
   ```
   node server.js
   ```

7. Open browser and visit:
   ```
   http://localhost:5000
   ```

---

## .env Setup

Create a file named `.env` in the root folder:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/blogdb
JWT_SECRET=mysecretkey123
```

For MongoDB Atlas, replace MONGO_URI with your Atlas connection string.

IMPORTANT: Never upload your actual .env to GitHub. Add it to .gitignore.

---

## MongoDB Setup

Option 1 - Local MongoDB:
- Install MongoDB Community from mongodb.com
- Start MongoDB: mongod
- MONGO_URI=mongodb://localhost:27017/blogdb

Option 2 - MongoDB Atlas (Cloud):
- Create free account at cloud.mongodb.com
- Create a cluster
- Get the connection string
- MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blogdb

---

## Available Routes

| Method | Route                     | Access    | Description               |
|--------|---------------------------|-----------|---------------------------|
| GET    | /register                 | Public    | Show register form        |
| POST   | /register                 | Public    | Register a new user       |
| GET    | /login                    | Public    | Show login form           |
| POST   | /login                    | Public    | Login and get JWT cookie  |
| GET    | /logout                   | Public    | Logout, clear cookie      |
| GET    | /articles                 | Public    | Show all articles         |
| GET    | /articles/new             | Auth      | Show create article form  |
| POST   | /articles                 | Auth      | Create new article        |
| GET    | /articles/:id             | Public    | Show single article       |
| GET    | /articles/edit/:id        | Auth      | Show edit form            |
| POST   | /articles/update/:id      | Auth      | Update article            |
| GET    | /articles/delete/:id      | Auth      | Delete article            |
| GET    | /articles/my-articles     | Auth      | Show my articles          |
| POST   | /articles/:id/comments    | Auth      | Add comment               |

---

## How to Make a User Admin

After registering normally, go to MongoDB and manually update:

Change:
  role: "user"

To:
  role: "admin"

This is intentional - users should not be able to make themselves admin.

---

## Project Flow

Register
   |
   v
Login (email + password)
   |
   v
bcrypt compares hashed password
   |
   v
JWT created (payload: userId, role, username)
   |
   v
JWT stored in Cookie (httpOnly)
   |
   v
User visits protected route
   |
   v
authMiddleware reads Cookie
   |
   v
JWT verified with JWT_SECRET
   |
   v
req.user = { userId, role, username }
   |
   v
User creates article (author = req.user.userId)
   |
   v
Article saved in MongoDB
   |
   v
Article.populate("author") fetches username
   |
   v
Article displayed with author name

---

## JWT Explanation (Simple)

JWT = JSON Web Token

It is like a digital ID card that proves who you are.

Structure: header.payload.signature

Payload contains: userId, role, username

The server signs it with JWT_SECRET.
When the user sends the token back, the server verifies the signature.
If valid, the server trusts the user info inside.

---

## Cookie Explanation (Simple)

A cookie is a small piece of data stored in the user's browser.

When login succeeds, we set:
  res.cookie("token", jwtToken, { httpOnly: true })

httpOnly = JavaScript in the browser CANNOT read this cookie.
This makes it more secure.

On every request, the browser automatically sends the cookie.
The server reads it with:
  req.cookies.token

---

## Population Explanation (Simple)

MongoDB stores only the ID (ObjectId) of related documents.

Example: Article stores author's ObjectId, not the full user object.

When we use .populate("author"), Mongoose automatically:
1. Reads the ObjectId from article.author
2. Looks up that User in the database
3. Replaces the ID with the actual user object

So instead of article.author = "65abc123..."
We get article.author = { username: "john", email: "john@example.com" }

---

## Commands

Install dependencies:
```
npm install express ejs mongoose jsonwebtoken cookie-parser bcryptjs dotenv body-parser
```

Run project:
```
node server.js
```

Run with nodemon (optional, auto-restart on changes):
```
npm install -g nodemon
nodemon server.js
```
