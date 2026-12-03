import axios from "axios";
const apiBaseUrl = "http://localhost:3000";

const api = axios.create({ baseURL: apiBaseUrl });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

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

export function getProduct() {
  return api.get("/add_product");//
}// This function sends a GET request to the backend to retrieve the list of products.

export function adminAddProductAxiosFunction(data) {
  return api.post("/add_product", data);
}

export function adminUpdateProductAxiosFunction(data) { //
  return api.put("/add_product/update", data);
}

export function adminDeleteProductAxiosFunction(productId) {
  return api.delete("/add_product/delete", { data: { productId } });
}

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