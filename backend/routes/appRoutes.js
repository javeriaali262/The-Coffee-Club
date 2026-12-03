import express from "express";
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
import { authenticate, authorize } from "../middleware/auth.js";

const router = express.Router();// Connect API routes to their controller functions.

router.post("/customers", signupCustomer); // Handle customer signup requests.
router.post("/customers/login", loginCustomer);
router.post("/admins", signupAdmin);
router.post("/admins/login", loginAdmin);
router.post("/riders", signupRider);
router.post("/riders/login", loginRider);
router.get("/riders", authenticate, authorize("admin"), getRiders);
router.get("/riders/me/orders", authenticate, authorize("rider"), getAssignedRiderOrders);
router.put("/admins/profile", authenticate, authorize("admin"), updateAdminProfile);//request to update admin profile
router.get("/customers/me/orders", authenticate, authorize("customer"), getMyOrders);
router.get("/customers/me/reservations", authenticate, authorize("customer"), getMyReservations);
router.post("/reservations", authenticate, authorize("customer"), createReservation);
router.post("/orders", authenticate, authorize("customer"), createOrder);
router.get("/orders", authenticate, authorize("admin"), getOrders);//read
router.put("/orders/:orderId/assignment", authenticate, authorize("admin"), assignOrderToRider);
router.put("/orders/:orderId/status", authenticate, authorize("admin"), updateOrderStatus);
router.put("/orders/:orderId/pickup", authenticate, authorize("admin", "rider"), pickupOrder);
router.put("/orders/:orderId/drop", authenticate, authorize("admin", "rider"), dropOrder);
router.post("/feedback", authenticate, authorize("customer"), createFeedback);
router.post("/complaints", authenticate, authorize("customer"), createComplaint);//write
router.get("/complaints", authenticate, authorize("admin"), getComplaints);//read
router.put("/complaints/:complaintId", authenticate, authorize("admin"), updateComplaint);//update

export default router;
