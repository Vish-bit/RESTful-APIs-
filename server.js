const express = require("express");
const bodyParser = require("body-parser");
const { body, param, validationResult } = require("express-validator");
const jwt = require("jsonwebtoken");

const app = express();
app.use(bodyParser.json());

const SECRET_KEY = "mysecretkey"; 

const user = { username: "admin", password: "password123" };

let ships = [];
let nextId = 1;

// Middleware for validation error handling
function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

// Middleware to protect routes
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Format: Bearer <token>
  if (!token) return res.status(401).json({ message: "Access token required" });

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user;
    next();
  });
}

// LOGIN
app.post(
  "/login",
  [
    body("username").isString().notEmpty(),
    body("password").isString().notEmpty(),
  ],
  handleValidationErrors,
  (req, res) => {
    const { username, password } = req.body;

    if (username !== user.username || password !== user.password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ username: user.username }, SECRET_KEY, {
      expiresIn: "1h",
    });
    res.json({ token });
  }
);

// GET /ships - public
app.get("/ships", (req, res) => {
  res.json(ships);
});

// POST /ships - protected
app.post(
  "/ships",
  authenticateToken,
  [
    body("name").isString().notEmpty().withMessage("Name is required"),
    body("email").optional().isEmail().withMessage("Email must be valid"),
  ],
  handleValidationErrors,
  (req, res) => {
    const { name, email } = req.body;
    const newShip = {
      id: nextId++,
      name,
      email: email || null,
      createdAt: new Date().toISOString(),
    };
    ships.push(newShip);
    res.status(201).json(newShip);
  }
);

// GET /ships/:id - public
app.get(
  "/ships/:id",
  [param("id").isInt().withMessage("ID must be an integer")],
  handleValidationErrors,
  (req, res) => {
    const id = parseInt(req.params.id);
    const ship = ships.find((s) => s.id === id);
    if (!ship) return res.status(404).json({ message: "Ship not found" });
    res.json(ship);
  }
);

// PUT /ships/:id - protected
app.put(
  "/ships/:id",
  authenticateToken,
  [
    param("id").isInt().withMessage("ID must be an integer"),
    body("name").optional().isString().withMessage("Name must be a string"),
    body("email").optional().isEmail().withMessage("Email must be valid"),
  ],
  handleValidationErrors,
  (req, res) => {
    const id = parseInt(req.params.id);
    const ship = ships.find((s) => s.id === id);
    if (!ship) return res.status(404).json({ message: "Ship not found" });

    const { name, email } = req.body;
    if (name) ship.name = name;
    if (email) ship.email = email;

    res.json(ship);
  }
);

// DELETE /ships/:id - protected
app.delete(
  "/ships/:id",
  authenticateToken,
  [param("id").isInt().withMessage("ID must be an integer")],
  handleValidationErrors,
  (req, res) => {
    const id = parseInt(req.params.id);
    const index = ships.findIndex((s) => s.id === id);
    if (index === -1)
      return res.status(404).json({ message: "Ship not found" });

    const deletedShip = ships.splice(index, 1);
    res.json({ message: "Ship deleted", deletedShip });
  }
);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
