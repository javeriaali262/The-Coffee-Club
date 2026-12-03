// .env file se database settings load karta hai.
import "dotenv/config";
// MongoDB connection ke liye Mongoose import hai.
import mongoose from "mongoose";
// Plain-text password ko secure hash mein badalne ke liye bcrypt import hai.
import bcrypt from "bcryptjs";
// Har user type ke password records update karne ke models import hain.
import Customer from "../models/customer.js";
import Admin from "../models/admin.js";
import Rider from "../models/rider.js";

// Check karta hai ke password pehle se bcrypt hash jaisa lagta hai ya nahi.
const isHashed = (value) => typeof value === "string" && /^\$2[aby]\$/.test(value);

// Diye gaye model ke un-hashed passwords hash karke save karta hai.
async function hashCollection(name, model) {
  // Password field ko select karke tamam records database se laata hai.
  const docs = await model.find().select("+password");
  // Is run mein hash kiye gaye passwords ki ginti rakhta hai.
  let hashed = 0;

  // Har record ka password check karke zaroorat par hash karta hai.
  for (const doc of docs) {
    if (!doc.password || isHashed(doc.password)) continue;
    // Password ko bcrypt se hash karke database mein save karta hai.
    doc.password = await bcrypt.hash(doc.password, 10);
    await doc.save();
    hashed++;
  }

  // Hash kiye aur pehle se hashed/skipped records ki ginti batata hai.
  console.log(`${name}: ${hashed} hashed, ${docs.length - hashed} already hashed/skipped`);
}

// Database connect karke customer, admin aur rider passwords migrate karta hai.
try {
  await mongoose.connect(process.env.MONGODB_URI);
  await hashCollection("customers", Customer);
  await hashCollection("admins", Admin);
  await hashCollection("riders", Rider);
  console.log("Password migration complete");
} catch (error) {
  // Migration fail ho to error log karta hai aur process ko failed mark karta hai.
  console.error("Password migration failed:", error);
  process.exitCode = 1;
} finally {
  // Kamyabi ya error, dono surat mein database connection band karta hai.
  await mongoose.disconnect();
}
