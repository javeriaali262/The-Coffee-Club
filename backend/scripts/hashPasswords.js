import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Customer from "../models/customer.js";
import Admin from "../models/admin.js";
import Rider from "../models/rider.js";

const isHashed = (value) => typeof value === "string" && /^\$2[aby]\$/.test(value);

async function hashCollection(name, model) {
  const docs = await model.find().select("+password");
  let hashed = 0;

  for (const doc of docs) {
    if (!doc.password || isHashed(doc.password)) continue;
    doc.password = await bcrypt.hash(doc.password, 10);
    await doc.save();
    hashed++;
  }

  console.log(`${name}: ${hashed} hashed, ${docs.length - hashed} already hashed/skipped`);
}

try {
  await mongoose.connect(process.env.MONGODB_URI);
  await hashCollection("customers", Customer);
  await hashCollection("admins", Admin);
  await hashCollection("riders", Rider);
  console.log("Password migration complete");
} catch (error) {
  console.error("Password migration failed:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
