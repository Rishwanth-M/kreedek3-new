import { BrowserRouter, Routes, Route } from "react-router-dom";


import Home from "./pages/Home";
import Township from "./pages/Township";
import Coaches from "./pages/Coaches";
import ScrollToTop from "./components/ScrollToTop";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Enroll from "./pages/Enroll";
import Success from "./pages/Success";
import ResetPassword from "./pages/ResetPassword";
import Preview from "./pages/Preview";
import Contact from "./pages/Contact";

import { AuthProvider } from "./context/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <video
  autoPlay
  loop
  muted
  playsInline
  className="fixed top-0 left-0 w-full h-full object-cover z-[-2] blur-[2px] scale-105"
>
  <source src="https://res.cloudinary.com/dwse1tffo/video/upload/v1774806518/bg_1_rms72g.mp4" type="video/mp4" />
</video>

{/* 🔥 DARK OVERLAY (IMPORTANT) */}
<div className="fixed inset-0 bg-[#02140f]/70 z-[-1]"></div>
        <ScrollToTop />

        

        <Routes>
          {/* PUBLIC */}
          <Route path="/" element={<Home />} />
          <Route path="/township" element={<Township />} />
          <Route path="/coaches" element={<Coaches />} />
          <Route path="/contact" element={<Contact />} />


          {/* AUTH */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* FLOW */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/enroll" element={<Enroll />} />
          <Route path="/preview" element={<Preview />} />
          <Route path="/success" element={<Success />} />
        </Routes>

      </BrowserRouter>
    </AuthProvider>
  );
}