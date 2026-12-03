// MongoDB schema aur model banane ke liye Mongoose import hai.
import mongoose from "mongoose";

// Customer record mein allowed fields aur unke rules define karta hai.
const customerSchema = new mongoose.Schema({
  // Customer ka naam lazmi hai.
  name: { type: String, required: true },
  // Email lazmi hai aur do customers ka email aik jaisa nahi ho sakta.
  email: { type: String, required: true, unique: true },
  // Password database mein lazmi hai magar aam queries mein hide rehta hai.
  password: { type: String, required: true, select: false },
});

// Customer collection ke liye Mongoose model export karta hai.
export default mongoose.model("Customer", customerSchema);
