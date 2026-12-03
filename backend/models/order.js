// MongoDB schema aur model banane ke liye Mongoose import hai.
import mongoose from "mongoose";

// Order mein save hone wale fields, nested details aur validation rules.
const orderSchema = new mongoose.Schema({
  // Har order ko pehchanne wala unique ID.
  orderId: { type: String, required: true, unique: true },
  // Customer aur assigned rider ki IDs se unke orders dhoondhna tez hota hai.
  customerId: { type: String, index: true },
  assignedRiderId: { type: String, default: null, index: true },
  // Order place karne wale customer ka naam.
  name: { type: String, required: true },
  // Order ki product ID aur us waqt ki product details.
  productId: { type: String, required: true },
  category: { type: String, required: true },
  item: { type: String, required: true },
  productPrice: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  quantity: { type: Number, required: true },
  // Delivery aur payment ki bunyadi details.
  address: { type: String, required: true },
  payment: { type: String, required: true },
  // Naye order ka status Pending hota hai.
  status: { type: String, default: "Pending" },
  // Rider ke pickup waqt location, time aur note save hote hain.
  pickup: {
    location: String,
    time: String,
    note: String,
  },
  // Delivery ke waqt customer, address, time aur jama payment save hoti hai.
  delivery: {
    customerName: String,
    address: String,
    time: String,
    payment: Number,
  },
});

// Order collection ko access karne wala Mongoose model export karta hai.
export default mongoose.model("Order", orderSchema);
// Is model ko controllers order records create aur update karne ke liye use karte hain.
