# Todo List Application

A simple Todo List Application built with Express.js, EJS, and Node.js. Users can add, view, and manage daily tasks through a clean web interface.

## Features

- Add new tasks
- View all tasks
- Delete tasks
- Server-side rendering using EJS
- Environment variables using dotenv
- Simple and responsive UI

## Technologies Used

- Node.js
- Express.js
- EJS
- dotenv
- CSS

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/todo-list.git
```

### 2. Navigate to Project Directory

```bash
cd todo-list
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Create a .env File

Create a `.env` file in the root directory:

```env
PORT=3000
```

### 5. Start the Application

```bash
npm start
```

or

```bash
nodemon app.js
```

## Project Structure

```text
todo-list/
│
├── node_modules/
├── public/
│   └── style.css
│
├── views/
│   └── index.ejs
│
├── .env
├── .gitignore
├── app.js
├── package.json
└── README.md
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| PORT | Server Port Number |

Example:

```env
PORT=3000
```

## Scripts

```json
{
  "start": "node app.js",
  "dev": "nodemon app.js"
}
```

## Future Improvements

- Edit Tasks
- Mark Tasks as Complete
- MongoDB Integration
- User Authentication
- Task Categories

## Author

Kazi Aarif

## License

MIT License