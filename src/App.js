import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Createaccount from "./components/Createaccount";
import Home from "./components/Home";
import SendOtp from "./components/Sendotp";
import VerifyOtp from "./components/Verifyotp";
import Login from "./components/Login";
import ForgotPassword from "./components/Forgotpassword";
import ResetPassword from "./components/Resetpassword";
import Admin from "./components/Admin";
import Student from "./components/Student";
import Staff from "./components/Staff";

function App() {
  return (
    <div className="App">

      <Header />

      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Create Account */}
        <Route
          path="/create-account"
          element={<Createaccount />}
        />

        {/* Send OTP */}
        <Route
          path="/send-otp"
          element={<SendOtp />}
        />

        {/* Verify OTP */}
        <Route
          path="/Verify-Otp"
          element={<VerifyOtp />}
        />

        {/* Login */}
        <Route
          path="/Login"
          element={<Login />}
        />

        {/* Forgot Password */}
        <Route
          path="/Forgot-Password"
          element={<ForgotPassword />}
        />

        {/* Reset Password */}
        <Route
          path="/reset-Password"
          element={<ResetPassword />}
        />

        {/* Admin */}
        <Route
          path="/Admin"
          element={<Admin />}
        />

        {/* Student */}
        <Route
          path="/Student"
          element={<Student />}
        />

        {/* Staff */}
        <Route
          path="/Staff"
          element={<Staff />}
        />

      </Routes>

    </div>
  );
}

export default App;