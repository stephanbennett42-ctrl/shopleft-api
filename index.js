const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Database Connection Configuration
const dbConfig = {
  host: "localhost",
  user: "root",
  password: "@Stephan6780i", // Leave this completely empty
  database: "shopleft_database",
  port: 3307,
};

// --- DATABASE FUNCTIONS ---

async function getUsers() {
  const connection = await mysql.createConnection(dbConfig);
  const [rows] = await connection.query("SELECT * FROM users");
  await connection.end();
  return rows;
}

async function getProducts() {
  const connection = await mysql.createConnection(dbConfig);
  const [rows] = await connection.query("SELECT * FROM products");
  await connection.end();
  return rows;
}

async function deleteProduct(productCode) {
  const connection = await mysql.createConnection(dbConfig);
  const [result] = await connection.query(
    "DELETE FROM products WHERE product_code = ?",
    [productCode],
  );
  await connection.end();
  return result;
}

async function insertProduct(code, name, price, quantity) {
  const connection = await mysql.createConnection(dbConfig);
  const [result] = await connection.query(
    "INSERT INTO products (product_code, product_name, product_price, product_quantity) VALUES (?, ?, ?, ?)",
    [code, name, price, quantity],
  );
  await connection.end();
  return result;
}

async function updateProduct(code, name, price, quantity) {
  const connection = await mysql.createConnection(dbConfig);
  const [result] = await connection.query(
    "UPDATE products SET product_name = ?, product_price = ?, product_quantity = ? WHERE product_code = ?",
    [name, price, quantity, code],
  );
  await connection.end();
  return result;
}

// --- PRODUCT ROUTES ---

app.get("/products", async (req, res) => {
  try {
    const products = await getProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/products", async (req, res) => {
  try {
    const { product_code, product_name, product_price, product_quantity } =
      req.body;
    await insertProduct(
      product_code,
      product_name,
      product_price,
      product_quantity,
    );
    res.status(201).json({ message: "Product added successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/products/:id", async (req, res) => {
  try {
    const { product_name, product_price, product_quantity } = req.body;
    await updateProduct(
      req.params.id,
      product_name,
      product_price,
      product_quantity,
    );
    res.json({ message: `Product ${req.params.id} updated successfully` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    await deleteProduct(req.params.id);
    res.json({ message: `Product ${req.params.id} removed successfully` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- USER ROUTES ---

app.get("/users", async (req, res) => {
  try {
    const users = await getUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- START SERVER ---

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
