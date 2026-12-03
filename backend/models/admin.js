// Mongoose schema aur model banane ke liye import hai.
import mongoose from "mongoose";
// Admin document ke fields aur unke rules define karta hai.
const adminSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Admin ka naam lazmi text field hai.
  // Har admin ka email unique aur lazmi hota hai.
  email: { type: String, required: true, unique: true },
  // Phone optional hai; value na di ho to khaali string rakhta hai.
  phone: { type: String, default: "" },
  // Password lazmi hai aur normal query results mein chhupa rehta hai.
  password: { type: String, required: true, select: false },
});

// Admin collection ke liye Mongoose model export karta hai.
export default mongoose.model("Admin", adminSchema);


// Model admin records ko database mein read/save karne ke kaam aata hai.