// MongoDB schema aur model banane ke liye Mongoose import hai.
import mongoose from "mongoose";

// Table reservation mein save hone wale fields aur unke rules.
const reservationSchema = new mongoose.Schema({
  // Customer ID se us customer ki reservations dhoondhi ja sakti hain.
  customerId: { type: String, index: true },
  // Booking karne wale ka naam aur phone number.
  name: { type: String, required: true },
  phone: { type: String, required: true },
  // Booking ki tareekh, waqt aur guests ki tadaad.
  date: { type: String, required: true },
  time: { type: String, required: true },
  guests: { type: Number, required: true },
  // Customer ki special request lazmi field hai.
  note: { type: String, required: true },
});

// Reservation collection ko access karne wala model export karta hai.
export default mongoose.model("Reservation", reservationSchema);
