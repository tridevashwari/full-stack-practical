const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// Custom Middleware
app.use((req, res, next) => {
  const currentTime = new Date().toISOString();
  console.log(`Request received at: ${currentTime}`);
  console.log(`Method: ${req.method}, URL: ${req.url}`);
  next();
});

let users = [];
let nextId = 1;

// GET / -> return "Server Running"
app.get('/', (req, res) => {
  res.json({
    message: "Server Running",
    time: new Date().toISOString()
  });
});

// GET /users -> Return all users
app.get('/users', (req, res) => {
  res.json({
    data: users,
    message: "Operation successful",
    time: new Date().toISOString()
  });
});

// POST /users -> Add a new user
app.post('/users', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Name and email are required",
      time: new Date().toISOString()
    });
  }

  const userExists = users.some(u => u.email === email);
  if (userExists) {
    return res.status(400).json({
      message: "Email already exists",
      time: new Date().toISOString()
    });
  }

  const newUser = {
    id: nextId++,
    name,
    email
  };
  users.push(newUser);

  res.status(201).json({
    message: "User added successfully",
    data: newUser,
    time: new Date().toISOString()
  });
});

// GET /users/:id -> Return specific user
app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
      time: new Date().toISOString()
    });
  }

  res.json({
    message: "Operation successful",
    data: user,
    time: new Date().toISOString()
  });
});

// DELETE /users/:id -> Delete user by ID
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({
      message: "User not found",
      time: new Date().toISOString()
    });
  }

  users.splice(userIndex, 1);
  res.json({
    message: "User deleted successfully",
    time: new Date().toISOString()
  });
});

// POST /login -> Basic authentication
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "All fields required",
      time: new Date().toISOString()
    });
  }

  if (email === "admin@gmail.com" && password === "1234") {
    return res.json({
      message: "Login Success",
      time: new Date().toISOString()
    });
  } else {
    return res.status(401).json({
      message: "Invalid Credentials",
      time: new Date().toISOString()
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
