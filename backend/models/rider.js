// MongoDB schema aur model banane ke liye Mongoose import hai.
import mongoose from "mongoose";

// Rider account ke fields aur unke validation rules define karta hai.
const riderSchema = new mongoose.Schema({
  // Rider ka naam.
  name: { type: String, required: true },
  // Rider ka unique email address.
  email: { type: String, required: true, unique: true },
  // Password lazmi hai magar aam queries mein chhupa rehta hai.
  password: { type: String, required: true, select: false },
});

// Rider collection ko use karne wala Mongoose model export karta hai.
export default mongoose.model("Rider", riderSchema);
