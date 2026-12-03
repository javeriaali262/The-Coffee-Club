// Express router API ke endpoints register karta hai.
import express from "express";
// Request handlers controllers se import hote hain.
import {
  createComplaint,
  createFeedback,
  createOrder,
  createReservation,
  dropOrder,
  assignOrderToRider,
  getAssignedRiderOrders,
  getComplaints,
  getMyOrders,
  getMyReservations,
  getOrders,
  getRiders,
  loginAdmin,
  loginCustomer,
  loginRider,
  pickupOrder,
  signupAdmin,
  signupCustomer,
  signupRider,
  updateAdminProfile,
  updateComplaint,
  updateOrderStatus,
} from "../controllers/appController.js";
// Login check aur role permissions ke middleware import hote hain.
import { authenticate, authorize } from "../middleware/auth.js";

// Router banata hai taa-ke app ke endpoints alag se define hon.
const router = express.Router();

// Customer, admin aur rider ke signup/login endpoints hain.
router.post("/customers", signupCustomer);
router.post("/customers/login", loginCustomer);
router.post("/admins", signupAdmin);
router.post("/admins/login", loginAdmin);
router.post("/riders", signupRider);
router.post("/riders/login", loginRider);
// Admin ko riders ki list aur rider ko apne assigned orders deta hai.
router.get("/riders", authenticate, authorize("admin"), getRiders);
router.get("/riders/me/orders", authenticate, authorize("rider"), getAssignedRiderOrders);
// Sirf logged-in admin apna profile update kar sakta hai.
router.put("/admins/profile", authenticate, authorize("admin"), updateAdminProfile);
// Customer apne orders/reservations dekh aur nayi reservation/order bana sakta hai.
router.get("/customers/me/orders", authenticate, authorize("customer"), getMyOrders);
router.get("/customers/me/reservations", authenticate, authorize("customer"), getMyReservations);
router.post("/reservations", authenticate, authorize("customer"), createReservation);
router.post("/orders", authenticate, authorize("customer"), createOrder);
// Admin tamam orders dekh, rider assign aur order status update kar sakta hai.
router.get("/orders", authenticate, authorize("admin"), getOrders);
router.put("/orders/:orderId/assignment", authenticate, authorize("admin"), assignOrderToRider);
router.put("/orders/:orderId/status", authenticate, authorize("admin"), updateOrderStatus);
// Admin ya assigned rider pickup/drop details update kar sakta hai.
router.put("/orders/:orderId/pickup", authenticate, authorize("admin", "rider"), pickupOrder);
router.put("/orders/:orderId/drop", authenticate, authorize("admin", "rider"), dropOrder);
// Customer feedback/complaint bhejta hai; admin complaints dekh aur update karta hai.
router.post("/feedback", authenticate, authorize("customer"), createFeedback);
router.post("/complaints", authenticate, authorize("customer"), createComplaint);
router.get("/complaints", authenticate, authorize("admin"), getComplaints);
router.put("/complaints/:complaintId", authenticate, authorize("admin"), updateComplaint);

// Router ko backend entry file mein use karne ke liye export karta hai.
export default router;
