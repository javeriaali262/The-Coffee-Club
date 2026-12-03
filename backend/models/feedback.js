// MongoDB schema aur model banane ke liye Mongoose import hai.
import mongoose from "mongoose";

// Feedback record ke fields aur required rules define karta hai.
const feedbackSchema = new mongoose.Schema({
  // Feedback dene wale ka naam.
  name: { type: String, required: true },
  // Customer ki di hui rating.
  rating: { type: String, required: true },
  // Customer ka likha hua feedback.
  comment: { type: String, required: true },
});

// Feedback collection ko use karne wala model export karta hai.
export default mongoose.model("Feedback", feedbackSchema);
