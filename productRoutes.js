const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

// Path to JSON file
const filePath = path.join(__dirname, "../data/products.json");

// POST /products - Farmer uploads a product
router.post("/", (req, res) => {
  const { name, price, location } = req.body;
  const newProduct = { name, price, location };

  // Read existing data
  let products = [];
  if (fs.existsSync(filePath)) {
    products = JSON.parse(fs.readFileSync(filePath));
  }

  // Add new product
  products.push(newProduct);
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
  res.status(201).json({ message: "Product uploaded", product: newProduct });
});

// GET /products - View all products
router.get("/", (req, res) => {
  if (!fs.existsSync(filePath)) {
    return res.json([]);
  }
  const products = JSON.parse(fs.readFileSync(filePath));
  res.json(products);
});

module.exports = router;
