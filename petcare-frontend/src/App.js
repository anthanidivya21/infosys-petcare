import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Profile from "./pages/user/Profile";
import Navbar from "./components/Navbar";
import LiveChat from "./components/LiveChat";
import { CartProvider } from "./components/CartContext"; 

// Pages
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminApprovedDoctors from "./pages/admin/AdminDoctorApproval";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import UserDashboard from "./pages/user/UserDashboard";
import DoctorList from "./pages/user/DoctorList";
import BookAppointment from "./pages/user/BookAppointment";
import ProductList from "./pages/user/ProductList";
import ProductPayment from "./pages/user/ProductPayment";
import PaymentSuccess from "./pages/user/PaymentSuccess";

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/admin-approved-doctors" element={<AdminApprovedDoctors />} />
            
            {/* User/Pet Owner Dashboard */}
            <Route path="/user-dashboard" element={<UserDashboard />} />
            <Route path="/doctors" element={<DoctorList />} /> 
            <Route path="/book-appointment" element={<BookAppointment />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/product-payment" element={<ProductPayment />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="/profile" element={<Profile />} />

            {/* Doctor Routes - Fix: Added explicit path for dashboard and appointments */}
            <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
            <Route path="/appointments" element={<DoctorDashboard />} /> 
          </Routes>
        </div>
        <LiveChat />
      </Router>
    </CartProvider>
  );
}

export default App;