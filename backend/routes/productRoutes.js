// Express se product endpoints banata hai.
import express from "express";
// Uploaded image ko disk par save karne ke liye multer import hai.
import multer from "multer";
// Image filename ko unique banane ke liye UUID helper import hai.
import { randomUUID } from "node:crypto";
// Upload folder aur file extension ke paths banane ke helpers import hain.
import { dirname, extname, join } from "node:path";
// Current route file ka actual path nikalne ke liye URL helper import hai.
import { fileURLToPath } from "node:url";
// Product database operations ke handlers import hote hain.
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
// Product add/update/delete ko sirf authenticated admin ke liye allow karta hai.
import { authenticate, authorize } from "../middleware/auth.js";

// Product routes ke liye router banata hai.
const router = express.Router();
// Uploaded images ke liye backend ke andar uploads folder ka path set karta hai.
const uploadsDirectory = join(dirname(dirname(fileURLToPath(import.meta.url))), "uploads");
// Multer ko batata hai image kis folder aur kis naam se save karni hai.
const storage = multer.diskStorage({
  destination: uploadsDirectory,
  filename: (_req, file, callback) => {
    // Original extension rakhta hai magar file ko unique naam deta hai.
    callback(null, `${randomUUID()}${extname(file.originalname)}`);
  },
});
// Multer upload middleware storage settings ke saath tayyar karta hai.
const upload = multer({ storage });

// Products list karne ka public endpoint hai.
router.get("/", getProducts);
// Admin ke liye image upload karke product add karne ka endpoint hai.
router.post("/", authenticate, authorize("admin"), upload.single("productImage"), addProduct);
// Admin ke liye product update aur delete endpoints hain.
router.put("/update", authenticate, authorize("admin"), updateProduct);
router.delete("/delete", authenticate, authorize("admin"), deleteProduct);

// Router ko server file mein register karne ke liye export karta hai.
export default router;
