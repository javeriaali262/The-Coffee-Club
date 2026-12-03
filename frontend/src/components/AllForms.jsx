// Shared page styling load karta hai.
import '../App.css';

// ===== CUSTOMER =====
// Customer ke login, signup aur service forms import hote hain.
import CustomerLogin from './forms/CustomerLogin';
import CustomerSignup from './forms/CustomerSignup';
import CustomerReservation from './forms/CustomerReservation';
import CustomerPlaceOrder from './forms/CustomerPlaceOrder';
import CustomerFeedback from './forms/CustomerFeedback';
import CustomerComplaint from './forms/CustomerComplaint';

// ===== ADMIN =====
// Admin ke login aur management forms import hote hain.
import AdminLogin from './forms/AdminLogin';
import AdminAddProduct from './forms/AdminAddProduct';
import AdminUpdateProduct from './forms/AdminUpdateProduct';
import AdminDeleteProduct from './forms/AdminDeleteProduct';
import AdminManageOrders from './forms/AdminManageOrders';
import AdminManageComplaints from './forms/AdminManageComplaints';

// ===== RIDER =====
// Rider ke order pickup/drop forms import hote hain.
import RiderPickupOrder from './forms/RiderPickupOrder';
import RiderDropOrder from './forms/RiderDropOrder';

// Demo page par tamam role forms aik ke baad aik dikhata hai.
function AllForms() {
  return (
    // Bootstrap container forms ko width aur vertical spacing deta hai.
    <div className="container py-5">

      {/* ===== CUSTOMER ===== */}
      {/* Customer apna account bana, booking/order ya feedback bhej sakta hai. */}
      <CustomerLogin />
      <CustomerSignup />
      <CustomerReservation />
      <CustomerPlaceOrder /> 
      <CustomerFeedback /> 
      <CustomerComplaint /> 

      {/* ===== ADMIN ===== */}
      {/* Admin products, orders aur complaints manage kar sakta hai. */}
      <AdminLogin /> 
      <AdminAddProduct />
      <AdminUpdateProduct /> 
      <AdminDeleteProduct /> 
      <AdminManageOrders /> 
      <AdminManageComplaints />

      {/* ===== RIDER ===== */}
      {/* Rider assigned order pickup aur delivery ke forms dekhta hai. */}
      <RiderPickupOrder /> 
      <RiderDropOrder />

    </div>
  );
}

// AllForms component ko doosri files se import karne deta hai.
export default AllForms;