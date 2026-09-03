import { Routes, Route } from "react-router-dom";
import Header from "../src/components/Header";
import Createaccount from "../src/components/Createaccount"
import Home from "../src/components/Home"
import SendOtp from "./components/Sendotp";
import VerifyOtp from "./components/Verifyotp";
import Login from "./components/Login";
import ForgotPassword from "./components/Forgotpassword";
import ResetPassword from "./components/Resetpassword";

function App() {
  return (
    <div className="App">
      <Header />



      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/create-account" element={<Createaccount />} />

        <Route path="/send-otp" element={<SendOtp />} />

        <Route path="/Verify-Otp" element={<VerifyOtp />} />

        <Route path="/Login" element={<Login />} />

        <Route path="/Forgot-Password" element={<ForgotPassword />} />

        <Route path="/reset-Password" element={<ResetPassword />} />



      </Routes>



    </div>
  );
}

export default App;
