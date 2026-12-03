// Complaint/order IDs banane ke liye unique ID helper import hai.
import { randomUUID } from "node:crypto";
// Account passwords ko hash aur compare karne ke liye bcrypt import hai.
import bcrypt from "bcryptjs";
// Rider ID validate karne ke liye Mongoose import hai.
import mongoose from "mongoose";
// Har account aur business record ke database models import hote hain.
import Admin from "../models/admin.js";
import Complaint from "../models/complaint.js";
import Customer from "../models/customer.js";
import Feedback from "../models/feedback.js";
import Order from "../models/order.js";
import Product from "../models/product.js";
import Reservation from "../models/reservation.js";
import Rider from "../models/rider.js";
import { signAccessToken } from "../utils/tokens.js";


// Customer ke signup data ko database mein save karta hai.
export const signupCustomer = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const customer = new Customer({ name, email, password: hashedPassword });
    await customer.save();
    res.status(201).json({ message: "Customer account created successfully" });
  } catch (error) {
    console.error("Error creating customer:", error);
    res.status(400).json({ message: "Unable to create customer account. The email may already be registered." });
  }
};


// Customer ke login details verify karke access token deta hai.
export const loginCustomer = async (req, res) => {   //saving to the database takes time and doesn’t finish immediately.
  try {
    const customer = await Customer.findOne({ email: req.body.email }).select("+password");
    const validPassword = customer
      ? await bcrypt.compare(req.body.password, customer.password)
      : false;
    if (!customer || !validPassword) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const token = signAccessToken(customer, "customer");
    res.json({ message: "Customer login successful", token, role: "customer" });
  } catch (error) {
    console.error("Error logging in customer:", error);
    res.status(500).json({ message: "Unable to log in" });
  }
};


// Admin ka account password hash karke database mein banata hai.
export const signupAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = new Admin({ name, email, password: hashedPassword });
    await admin.save();//save the new admin to the database
    res.status(201).json({ message: "Admin account created successfully" });
  } catch (error) {  //error handling for duplicate email or other issues
    console.error("Error creating admin:", error);
    res.status(400).json({ message: "Unable to create admin account. The email may already be registered." });
  }
};

// Admin ke login details verify karke access token deta hai.
export const loginAdmin = async (req, res) => {
  try {
    const admin = await Admin.findOne({ email: req.body.email }).select("+password"); //find the admin in the database by email
    const validPassword = admin
      ? await bcrypt.compare(req.body.password, admin.password)
      : false;
    if (!admin || !validPassword) {  //check if the admin exists and if the password matches
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const token = signAccessToken(admin, "admin");
    res.json({ message: "Admin login successful", token, role: "admin", email: admin.email });
  } catch (error) {
    console.error("Error logging in admin:", error);
    res.status(500).json({ message: "Unable to log in" });
  }
};

// Rider ka account password hash karke database mein banata hai.
export const signupRider = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    await new Rider({ name, email, password: hashedPassword }).save();
    res.status(201).json({ message: "Rider account created successfully" });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email already registered" });
    }
    console.error("Error creating rider:", error);
    res.status(400).json({ message: "Unable to create rider account" });
  }
};

// Rider ke login details verify karke access token deta hai.
export const loginRider = async (req, res) => {
  try {
    const rider = await Rider.findOne({ email: req.body.email }).select("+password");
    const validPassword = rider
      ? await bcrypt.compare(req.body.password, rider.password)
      : false;
    if (!rider || !validPassword) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const token = signAccessToken(rider, "rider");
    res.json({ message: "Rider login successful", token, role: "rider", email: rider.email });
  } catch (error) {
    console.error("Error logging in rider:", error);
    res.status(500).json({ message: "Unable to log in" });
  }
};

// Admin ki profile details update karta hai.
export const updateAdminProfile = async (req, res) => {
  try {
    const { currentEmail, name, email, phone } = req.body;
    const admin = await Admin.findOneAndUpdate(
      { email: currentEmail },
      { name, email, phone },
      { new: true, runValidators: true },
    );
    if (!admin) {
      return res.status(404).json({ message: "Admin account not found" });
    }
    res.json({ message: "Admin profile updated successfully", email: admin.email });
  } catch (error) { // Handle validation errors and other errors
    console.error("Error updating admin profile:", error);
    res.status(400).json({ message: "Unable to update admin profile" });
  }
};

// Logged-in customer ke naam par table reservation banata hai.
export const createReservation = async (req, res) => {
  try {
    const reservation = new Reservation({
      ...req.body,
      customerId: req.user.id,
      guests: Number(req.body.guests),
    });
    await reservation.save();
    res.status(201).json({ message: "Table booked successfully" });
  } catch (error) {
    console.error("Error creating reservation:", error);
    res.status(400).json({ message: "Unable to create reservation" });
  }
};

// Logged-in customer ki reservations latest pehle karke bhejta hai.
export const getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ customerId: req.user.id }).sort({ _id: -1 });
    res.json(reservations);
  } catch (error) {
    console.error("Error fetching customer reservations:", error);
    res.status(500).json({ message: "Unable to fetch your reservations" });
  }
};

// Stock check karke order save karta hai; save fail ho to stock wapas karta hai.
export const createOrder = async (req, res) => {
  try {
    const quantity = Number(req.body.quantity);
    const product = await Product.findOneAndUpdate(
      { productId: req.body.productId, productStock: { $gte: quantity } },
      { $inc: { productStock: -quantity } },
      { new: true },
    );
    if (!product) { // Check whether the product was found and stock was available
      return res.status(400).json({ message: "Product not found or insufficient stock" }); // Send an error and stop
    }

    const order = new Order({ // Prepare a new order record
      orderId: randomUUID(), // Generate a unique order ID
      customerId: req.user.id,
      name: req.body.name, // Get the customer's name
      productId: product.productId, // Add the product ID
      category: product.productCategory, // Add the product category
      item: product.productName, // Add the product name
      productPrice: product.productPrice, // Add the price per item
      totalPrice: product.productPrice * quantity, // Calculate the total cost
      quantity, // Add the ordered quantity
      address: req.body.address, // Add the delivery address
      payment: req.body.payment, // Add the payment details
    });
    try { // Try to save the order
      await order.save(); // Save the order in the database
    } catch (error) { // If saving fails or any other error occurs, handle it
      await Product.updateOne({ productId: product.productId }, { $inc: { productStock: quantity } }); // Restore the deducted stock
      throw error; // Pass the error to the outer catch
    }
    res.status(201).json({ message: "Order placed successfully", order }); // Send success and order details
  } catch (error) { // Handle order creation errors
    console.error("Error creating order:", error); // Log the error for debugging
    res.status(400).json({ message: "Unable to place order" }); // Send an error response
  }
};

// Admin ke liye database ke tamam orders return karta hai.
export const getOrders = async (_req, res) => { // Get all orders
  try { // Try to fetch orders
    const orders = await Order.find(); // Find every order in the database
    res.json(orders); // Send the orders to the client
  } catch (error) { // Handle errors while fetching
    console.error("Error fetching orders:", error); // Log the error
    res.status(500).json({ message: "Unable to fetch orders" }); // Send an error response
  }
};

// Admin ko rider assignment ke liye riders ki basic details deta hai.
export const getRiders = async (_req, res) => {
  try {
    const riders = await Rider.find().select("_id name email").sort({ name: 1 });
    res.json(riders);
  } catch (error) {
    console.error("Error fetching riders:", error);
    res.status(500).json({ message: "Unable to fetch riders" });
  }
};

// Logged-in rider ko sirf uske naam par assigned orders deta hai.
export const getAssignedRiderOrders = async (req, res) => {
  try {
    const orders = await Order.find({ assignedRiderId: req.user.id }).sort({ _id: -1 });
    res.json(orders);
  } catch (error) {
    console.error("Error fetching assigned rider orders:", error);
    res.status(500).json({ message: "Unable to fetch your assigned orders" });
  }
};

// Admin ka chuna hua rider order ke saath assign karta hai.
export const assignOrderToRider = async (req, res) => {
  try {
    const { riderId } = req.body;
    if (typeof riderId !== "string" || !mongoose.isValidObjectId(riderId)) {
      return res.status(400).json({ message: "Select a valid rider" });
    }

    const rider = await Rider.findById(riderId).select("_id name email");
    if (!rider) {
      return res.status(404).json({ message: "Rider not found" });
    }

    const order = await Order.findOneAndUpdate(
      { orderId: req.params.orderId },
      { assignedRiderId: rider._id.toString() },
      { new: true, runValidators: true },
    );
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ message: `Order assigned to ${rider.name}`, order });
  } catch (error) {
    console.error("Error assigning order to rider:", error);
    res.status(500).json({ message: "Unable to assign order" });
  }
};

// Logged-in customer ke apne orders latest pehle karke deta hai.
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customerId: req.user.id }).sort({ _id: -1 });
    res.json(orders);
  } catch (error) {
    console.error("Error fetching customer orders:", error);
    res.status(500).json({ message: "Unable to fetch your orders" });
  }
};

// Admin ke diye hue naye status se order update karta hai.
export const updateOrderStatus = async (req, res) => { // Change an order's status
  try { // Try to update the order
    const order = await Order.findOneAndUpdate(
      { orderId: req.params.orderId }, // Find the order by its URL ID
      { status: req.body.status }, // Set the status from the request
      { new: true, runValidators: true }, // Return updated order and validate it
    );
    if (!order) { // Check if the order was found
      return res.status(404).json({ message: "Order not found" }); // Send not-found response
    }
    res.json({ message: "Order status updated successfully", order }); // Send success and updated order
  } catch (error) { // Handle update errors
    console.error("Error updating order status:", error); // Log the error
    res.status(400).json({ message: "Unable to update order status" }); // Send an error response
  }
};

// Order pickup details save karke status ko Ready for Delivery karta hai.
export const pickupOrder = async (req, res) => { // Confirm order pickup
  try { // Try to update the order
    const orderFilter = { orderId: req.params.orderId };
    if (req.user.role === "rider") {
      orderFilter.assignedRiderId = req.user.id;
    }
    const order = await Order.findOneAndUpdate(
      orderFilter, // Riders may update only orders assigned to them.
      { status: "Ready for Delivery", pickup: req.body }, // Set status and save pickup details
      { new: true, runValidators: true }, // Return updated order and validate it
    );
    if (!order) { // Check if the order was found
      return res.status(404).json({ message: "Order not found" }); // Send not-found response
    }
    res.json({ message: "Order pickup confirmed", order }); // Send confirmation and updated order
  } catch (error) { // Handle pickup errors
    console.error("Error confirming pickup:", error); // Log the error
    res.status(400).json({ message: "Unable to confirm pickup" }); // Send an error response
  }
};

// Delivery details save karke order ko Delivered mark karta hai.
export const dropOrder = async (req, res) => { // Confirm order delivery
  try { // Try to update the order
    const orderFilter = { orderId: req.params.orderId };
    if (req.user.role === "rider") {
      orderFilter.assignedRiderId = req.user.id;
    }
    const order = await Order.findOneAndUpdate(
      orderFilter, // Riders may update only orders assigned to them.
      { status: "Delivered", delivery: { ...req.body, payment: Number(req.body.payment) } }, // Save delivery details and convert payment to a number
      { new: true, runValidators: true }, // Return updated order and validate it
    );
    if (!order) { // Check if the order was found
      return res.status(404).json({ message: "Order not found" }); // Send not-found response
    }
    res.json({ message: "Order delivery confirmed", order }); // Send confirmation and updated order
  } catch (error) { // Handle delivery errors
    console.error("Error confirming delivery:", error); // Log the error
    res.status(400).json({ message: "Unable to confirm delivery" }); // Send an error response
  }
};

// Customer ka feedback database mein save karta hai.
export const createFeedback = async (req, res) => { // Save customer feedback
  try { // Try to create and save feedback
    const feedback = new Feedback(req.body); // Create feedback from request data
    await feedback.save(); // Save feedback in the database
    res.status(201).json({ message: "Thank you for your feedback" }); // Send success response
  } catch (error) { // Handle save errors
    console.error("Error saving feedback:", error); // Log the error
    res.status(400).json({ message: "Unable to save feedback" }); // Send an error response
  }
};

// Customer ki complaint ko unique ID ke saath database mein save karta hai.
export const createComplaint = async (req, res) => { // Submit a new complaint
  try { // Try to create and save the complaint
    const complaint = new Complaint({ ...req.body, complaintId: randomUUID() }); // Add a unique ID to request data
    await complaint.save(); // Save the complaint in the database
    res.status(201).json({ message: "Complaint submitted successfully" }); // Send success response
  } catch (error) { // Handle save errors
    console.error("Error saving complaint:", error); // Log the error
    res.status(400).json({ message: "Unable to submit complaint" }); // Send an error response
  }
};

// Admin ke liye tamam complaints database se laata hai.
export const getComplaints = async (_req, res) => { // Get all complaints
  try { // Try to fetch complaints
    const complaints = await Complaint.find(); // Find every complaint in the database
    res.json(complaints); // Send the complaints to the client
  } catch (error) { // Handle fetch errors
    console.error("Error fetching complaints:", error); // Log the error
    res.status(500).json({ message: "Unable to fetch complaints" }); // Send an error response
  }
};

// Complaint ka status aur admin ka jawab update karta hai.
export const updateComplaint = async (req, res) => { // Update a complaint
  try { // Try to update the complaint
    const complaint = await Complaint.findOneAndUpdate(
      { complaintId: req.params.complaintId }, // Find it by its URL ID
      { status: req.body.status, reply: req.body.reply }, // Set status and reply from the request
      { new: true, runValidators: true }, // Return updated complaint and validate it
    );
    if (!complaint) { // Check if the complaint was found
      return res.status(404).json({ message: "Complaint not found" }); // Send not-found response
    }
    res.json({ message: "Complaint updated successfully", complaint }); // Send success and updated complaint
  } catch (error) { // Handle update errors
    console.error("Error updating complaint:", error); // Log the error
    res.status(400).json({ message: "Unable to update complaint" }); // Send an error response
  }
};

//request idr sy jaye gi or response idr sy ay gi
