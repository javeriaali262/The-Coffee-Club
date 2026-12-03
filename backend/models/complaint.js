// MongoDB schema aur model banane ke liye Mongoose import hai.
import mongoose from "mongoose";

// Complaint document mein save hone wale fields aur unke rules.
const complaintSchema = new mongoose.Schema({
  // Har complaint ka unique ID lazmi hai.
  complaintId: { type: String, required: true, unique: true },
  // Complaint bhejne wale customer ka naam.
  name: { type: String, required: true },
  // Complaint se mutaliq order number.
  orderNumber: { type: String, required: true },
  // Complaint ki category/type.
  type: { type: String, required: true },
  // Customer ki tafseeli complaint.
  details: { type: String, required: true },
  // Shuru mein complaint Pending hoti hai.
  status: { type: String, default: "Pending" },
  // Admin ka jawab; abhi jawab na ho to khaali rehta hai.
  reply: { type: String, default: "" },
});

// Complaint collection ko use karne wala model export karta hai.
export default mongoose.model("Complaint", complaintSchema);
