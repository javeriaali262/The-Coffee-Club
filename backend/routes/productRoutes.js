import express from "express";
import multer from "multer";
import { randomUUID } from "node:crypto";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { authenticate, authorize } from "../middleware/auth.js";

const router = express.Router();
const uploadsDirectory = join(dirname(dirname(fileURLToPath(import.meta.url))), "uploads");
const storage = multer.diskStorage({
  destination: uploadsDirectory,
  filename: (_req, file, callback) => {
    callback(null, `${randomUUID()}${extname(file.originalname)}`);
  },
});
const upload = multer({ storage });

router.get("/", getProducts);
router.post("/", authenticate, authorize("admin"), upload.single("productImage"), addProduct);
router.put("/update", authenticate, authorize("admin"), updateProduct);
router.delete("/delete", authenticate, authorize("admin"), deleteProduct);

export default router;
