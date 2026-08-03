const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// --- PRODUCT ROUTES ---
app.get('/products', (req, res) => {
    res.json({ message: "This is the GET product path" });
});

app.post('/products', (req, res) => {
    res.json({ message: "This is the POST product path and a new product was added" });
});

app.put('/products/:id', (req, res) => {
    res.json({ message: `This is the PUT product path and product with ID ${req.params.id} was updated` });
});

app.patch('/products/:id', (req, res) => {
    res.json({ message: `This is the PATCH product path and product with ID ${req.params.id} was partially updated` });
});

app.delete('/products/:id', (req, res) => {
    res.json({ message: `This is the DELETE product path and product with ID ${req.params.id} was removed` });
});

// --- USER ROUTES ---
app.get('/users', (req, res) => {
    res.json({ message: "this is the GET user path" });
});

app.post('/users', (req, res) => {
    res.json({ message: "This is the POST user path and something was added" });
});

app.put('/users/:id', (req, res) => {
    res.json({ message: `This is the PUT user path and user with ID ${req.params.id} was updated` });
});

app.patch('/users/:id', (req, res) => {
    res.json({ message: `This is the PATCH user path and user with ID ${req.params.id} was partially updated` });
});

app.delete('/users/:id', (req, res) => {
    res.json({ message: `This is the DELETE user path and user with ID ${req.params.id} was removed` });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});