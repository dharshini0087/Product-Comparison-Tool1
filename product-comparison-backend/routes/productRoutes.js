const express = require("express");
const Product = require("../models/productSchema");

const router = express.Router();

// ➕ Add a New Product (POST)
router.post("/", async (req, res) => {
  try {
    const { name, price, imageUrl, features, qualityScore, security, performance, durability } = req.body;

    if (!name || !price) {
      return res.status(400).json({ error: "Product name and price are required" });
    }

    const newProduct = new Product({
      name,
      price,
      imageUrl: imageUrl || "https://via.placeholder.com/150",
      features: features || [],
      qualityScore: qualityScore || 0,
      security: security || {},
      performance: performance || {},
      durability: durability || {},
    });

    await newProduct.save();
    res.status(201).json({ message: "Product added successfully", product: newProduct });

  } catch (error) {
    console.error("Error saving product:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// 🛒 Fetch All Products (GET) after they are added
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    console.error("Fetch Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
