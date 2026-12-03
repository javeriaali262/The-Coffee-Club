// MongoDB schema aur model banane ke liye Mongoose import hai.
import mongoose from "mongoose";

// Product record mein save hone wale fields aur unki validation.
const productSchema = new mongoose.Schema({
  // Product ki unique ID, jo orders mein bhi use hoti hai.
  productId: {
    type: String,
    required: true,
    unique: true,
  },
  // Menu par dikhne wala product name.
  productName: {
    type: String,
    required: true,
  },
  // Product ki qeemat.
  productPrice: {
    type: Number,
    required: true,
  },
  // Available stock ki tadaad.
  productStock: {
    type: Number,
    required: true,
  },
  // Menu category, misal ke taur par Coffee ya Pizza.
  productCategory: {
    type: String,
    required: true,
  },
  // Uploaded product image ka URL/path.
  productImage: {
    type: String,
    required: true,
  },
});

// Schema se Product model banata hai.
const Product = mongoose.model("Product", productSchema);

// Product model ko controller files mein use karne ke liye export karta hai.
export default Product;
