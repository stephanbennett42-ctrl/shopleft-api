const express = require("express");
const mysql = require("mysql2");

const app = express();

// Middleware to parse JSON bodies for our POST and PUT requests
app.use(express.json());

// 1. Database Connection (Link to your Exercise 3 database)
const db = mysql.createConnection({
  host: "localhost", // Replace with your MySQL host
  user: "root", // Replace with your MySQL username
  password: "@Stephan6780i", // Replace with your MySQL password
  database: "shopleft_database", // Ensure this matches your Exercise 3 database name
  port: 3307, // Replace with your MySQL port if different
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err.stack);
    return;
  }
  console.log("Connected to MySQL database.");
});

// ==========================================
// 2. PRODUCTS ROUTES
// ==========================================

// a. Return all products
app.get("/products", (req, res) => {
  const sql = "SELECT * FROM products";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// b. Return a single product based on product_code
app.get("/products/:code", (req, res) => {
  const sql = "SELECT * FROM products WHERE products.product_code = ?";
  db.query(sql, [req.params.code], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ message: "Product not found" });
    res.json(results[0]);
  });
});

// c. Insert a new product
app.post("/products", (req, res) => {
  const { product_code, product_name, product_price, product_quantity } =
    req.body;
  const sql =
    "INSERT INTO products (product_code, product_name, product_price, product_quantity) VALUES (?, ?, ?, ?)";
  db.query(
    sql,
    [product_code, product_name, product_price, product_quantity],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: "Product created successfully" });
    },
  );
});

// d. Delete a product based on product_code
app.delete("/products/:code", (req, res) => {
  const sql = "DELETE FROM products WHERE products.product_code = ?";
  db.query(sql, [req.params.code], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Product deleted successfully" });
  });
});

// e. Update a product based on product_code
app.put("/products/:code", (req, res) => {
  const { product_name, product_price, product_quantity } = req.body;
  const sql =
    "UPDATE products SET product_name = ?, product_price = ?, product_quantity = ? WHERE products.product_code = ?";
  db.query(
    sql,
    [product_name, product_price, product_quantity, req.params.code],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Product updated successfully" });
    },
  );
});
// ==========================================
// 3. USERS ROUTES
// ==========================================

// f. Return all users
app.get("/users", (req, res) => {
  const sql = "SELECT * FROM users";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// g. Return a single user based on primary key
app.get("/users/:id", (req, res) => {
  const sql = "SELECT * FROM users WHERE users.id = ?";
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ message: "User not found" });
    res.json(results[0]);
  });
});

// h. Insert a new user
app.post("/users", (req, res) => {
  const { email, first_name, last_name, password } = req.body;
  const sql =
    "INSERT INTO users (email, first_name, last_name, password) VALUES (?, ?, ?, ?)";
  db.query(sql, [email, first_name, last_name, password], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({
      message: "User created successfully",
      insertId: results.insertId,
    });
  });
});

// i. Delete a user based on primary key
app.delete("/users/:id", (req, res) => {
  const sql = "DELETE FROM users WHERE users.id = ?";
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User deleted successfully" });
  });
});

// Update a user based on primary key
app.put("/users/:id", (req, res) => {
  const { email, first_name, last_name, password } = req.body;
  const sql =
    "UPDATE users SET email = ?, first_name = ?, last_name = ?, password = ? WHERE users.id = ?";
  db.query(
    sql,
    [email, first_name, last_name, password, req.params.id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "User updated successfully" });
    },
  );
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
