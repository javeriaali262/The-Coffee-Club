// Product collection ko database mein read aur update karne ke liye model import hai.
import Product from "../models/product.js";
// Har naye product ke liye unique ID banane ka helper import hai.
import { randomUUID } from "node:crypto";  

// Database ke tamam products frontend ko bhejta hai.
export const getProducts = async (_req, res) => {
  try {
    // Database unavailable ho to request ko aagay process nahi karta.
    if (Product.db.readyState !== 1) {
      return res.status(503).json({ message: "Database is not connected" });
    }

    // Product records database se laa kar response mein bhejta hai.
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    // Database read error log karke server error response bhejta hai.
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Error fetching products" });
  }
};

// Naya product aur uski image database mein save karta hai.
export const addProduct = async (req, res) => {
  try {
    // Image file na aaye to product create nahi karta.
    if (!req.file) {
      return res.status(400).send("Product image is required");
    }

    // Request ke fields aur uploaded image path se product object banata hai.
    const newProduct = new Product({
      productId: randomUUID(),
      productName: req.body.productName,
      productPrice: Number(req.body.productPrice),
      productStock: Number(req.body.productStock),
      productCategory: req.body.productCategory,
      productImage: `/uploads/${req.file.filename}`,
    });

    // Naya product database mein save karta hai.
    await newProduct.save();
    // Product save hone ke baad kamyabi ka jawab bhejta hai.
    res.status(201).send("Product added successfully");
  } catch (error) {
    // Save error log karke server error ka jawab deta hai.
    console.error("Error adding product:", error);
    res.status(500).send("Error adding product");
  }
};

// Product ki price aur stock ko nayi values se update karta hai.
export const updateProduct = async (req, res) => {
  try {
    // Update ke liye zaroori values request body se nikalta hai.
    const { productId, productPrice, productStock } = req.body;
    // ID, price aur stock ki values ko database tak bhejne se pehle validate karta hai.
    if (
      typeof productId !== "string" ||
      !productId.trim() ||
      productPrice === undefined ||
      productPrice === null ||
      productPrice === "" ||
      productStock === undefined ||
      productStock === null ||
      productStock === "" ||
      !Number.isFinite(Number(productPrice)) ||
      Number(productPrice) <= 0 ||
      !Number.isInteger(Number(productStock)) ||
      Number(productStock) < 0
    ) {
      return res.status(400).json({ message: "Valid product, price, and stock are required" });
    }

    // ID se product dhoondh kar price aur stock update karta hai.
    const product = await Product.findOneAndUpdate(
      { productId },
      { productPrice: Number(productPrice), productStock: Number(productStock) },
      { new: true, runValidators: true },
    );

    // Matching product na mile to not-found response bhejta hai.
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Updated product frontend ko wapas bhejta hai.
    res.json({ message: "Product updated successfully", product });
  } catch (error) {
    // Update error log karke server error response deta hai.
    console.error("Error updating product:", error);
    res.status(500).json({ message: "Error updating product" });
  }
};

// Product ID ke zariye product database se delete karta hai.
export const deleteProduct = async (req, res) => {
  try {
    // Delete hone wale product ki ID request se leta hai.
    const { productId } = req.body;
    // Khaali ya ghalat ID par delete request rokta hai.
    if (typeof productId !== "string" || !productId.trim()) {
      return res.status(400).json({ message: "A valid product is required" });
    }

    // Product ko dhoondh kar delete karta hai.
    const product = await Product.findOneAndDelete({ productId });

    // Product na mile to not-found jawab deta hai.
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Delete ki kamyabi aur product ID frontend ko batata hai.
    res.json({ message: "Product deleted successfully", productId });
  } catch (error) {
    // Delete error log karke server error response bhejta hai.
    console.error("Error deleting product:", error);
    res.status(500).json({ message: "Error deleting product" });
  }
};
