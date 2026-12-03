// Browser se backend ko HTTP requests bhejne ke liye Axios import hai.
import axios from "axios";
// Backend API ka base address yahan define hota hai.
const apiBaseUrl = "http://localhost:3000";

// Har request ke liye aik shared Axios client banata hai.
const api = axios.create({ baseURL: apiBaseUrl });

// Har request se pehle browser mein token ho to Authorization header mein lagata hai.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response errors check karta hai; unauthorized user ka stale token saaf karta hai.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const url = error.config?.url || "";
      const method = error.config?.method?.toLowerCase();
      const signupEndpoints = ["/api/customers", "/api/admins", "/api/riders"];
      const isAuthRequest = url.endsWith("/login") || (method === "post" && signupEndpoints.includes(url));
      if (!isAuthRequest) {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
      }
    }
    return Promise.reject(error);
  },
);

export { api };

// Menu products ko backend se mangwata hai.
export function getProduct() {
  return api.get("/add_product");//
}// This function sends a GET request to the backend to retrieve the list of products.

// Naya product aur uski image backend ko bhejta hai.
export function adminAddProductAxiosFunction(data) {
  return api.post("/add_product", data);
}

// Product ki price aur stock backend par update karta hai.
export function adminUpdateProductAxiosFunction(data) { //
  return api.put("/add_product/update", data);
}

// Product ID de kar us product ko backend se delete karwata hai.
export function adminDeleteProductAxiosFunction(productId) {
  return api.delete("/add_product/delete", { data: { productId } });
}

// Customer, admin aur rider ke signup/login API requests.
export function signupCustomer(data) {
  return api.post("/api/customers", data);
}

export function loginCustomer(data) {
  return api.post("/api/customers/login", data);
}

export function signupAdmin(data) {
  return api.post("/api/admins", data);
}

export function loginAdmin(data) {
  return api.post("/api/admins/login", data);
}

export function signupRider(data) {
  return api.post("/api/riders", data);
}

export function loginRider(data) {
  return api.post("/api/riders/login", data);
}

// Admin ki profile update aur customer reservation/order APIs.
export function updateAdminProfile(data) {
  return api.put("/api/admins/profile", data);
}

export function createReservation(data) {
  return api.post("/api/reservations", data);
}

export function getMyReservations() {
  return api.get("/api/customers/me/reservations");
}

export function createOrder(data) {
  return api.post("/api/orders", data);
}

export function getMyOrders() {
  return api.get("/api/customers/me/orders");
}

// Admin/rider ke orders aur rider assignment/status updates ki APIs.
export function getOrders() {
  return api.get("/api/orders");
}

export function getRiders() {
  return api.get("/api/riders");
}

export function assignRiderToOrder(orderId, riderId) {
  return api.put(`/api/orders/${orderId}/assignment`, { riderId });
}

export function getAssignedRiderOrders() {
  return api.get("/api/riders/me/orders");
}

export function updateOrderStatus(orderId, status) {
  return api.put(`/api/orders/${orderId}/status`, { status });
}

export function pickupOrder(orderId, data) {
  return api.put(`/api/orders/${orderId}/pickup`, data);
}

export function dropOrder(orderId, data) {
  return api.put(`/api/orders/${orderId}/drop`, data);
}

// Customer feedback/complaints bhejne aur admin complaints update karne ki APIs.
export function createFeedback(data) {
  return api.post("/api/feedback", data);
}

export function createComplaint(data) {
  return api.post("/api/complaints", data);
}

export function getComplaints() {
  return api.get("/api/complaints");
}

export function updateComplaint(complaintId, data) {
  return api.put(`/api/complaints/${complaintId}`, data);
}