import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const [message, setMessage] = useState("");

  // =========================
  // SEND OTP
  // =========================
  const handleSendOtp = async (e) => {
    e.preventDefault();

    setMessage("");

    // Check fields
    if (
      !email.trim() ||
      !newPassword.trim() ||
      !confirmPassword.trim()
    ) {
      setMessage("All fields are required");
      return;
    }

    // Check password match
    if (newPassword !== confirmPassword) {
      setMessage("Password does not match");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/send-otp",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: email,
            purpose: "forgotPassword",
          }),
        }
      );

      const data = await response.json();

      console.log("SEND OTP RESPONSE:", data);

      if (data.success) {
        setOtpSent(true);
        setMessage("OTP sent successfully!");
      } else {
        setMessage(data.message);
      }

    } catch (error) {
      console.log("SEND OTP ERROR:", error);
      setMessage("Backend connection failed");
    }
  };


  // =========================
  // VERIFY OTP + CHANGE PASSWORD
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    // Check fields
    if (
      !email.trim() ||
      !newPassword.trim() ||
      !confirmPassword.trim() ||
      !otp.trim()
    ) {
      setMessage("All fields are required");
      return;
    }

    // Check password match
    if (newPassword !== confirmPassword) {
      setMessage("Password does not match");
      return;
    }

    // OTP should be 6 digits
    if (otp.length !== 6) {
      setMessage("Invalid OTP");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/forgot-Password",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: email,
            otp: otp,
            newpassword: newPassword,
            confirmpassword: confirmPassword,
          }),
        }
      );

      const data = await response.json();

      console.log("FORGOT PASSWORD RESPONSE:", data);

      // Correct OTP
      if (data.success) {

        setMessage("Password changed successfully!");

        // Go to Login
        setTimeout(() => {
          navigate("/Login");
        }, 1500);

      } else {

        // Wrong OTP
        setMessage(data.message);
      }

    } catch (error) {
      console.log("FORGOT PASSWORD ERROR:", error);
      setMessage("Backend connection failed");
    }
  };


  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Forgot Password
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Reset your password
        </p>


        <form
          onSubmit={otpSent ? handleSubmit : handleSendOtp}
          autoComplete="off"
          className="mt-8"
        >

          {/* ================= EMAIL ================= */}

          <label className="font-medium text-gray-700">
            Email Address
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage("");
            }}
            placeholder="Enter your email"
            autoComplete="off"
            className="w-full border border-gray-300 rounded-lg
            px-4 py-3 mt-2
            focus:outline-none focus:border-blue-500"
          />


          {/* ================= NEW PASSWORD ================= */}

          <label className="font-medium text-gray-700 block mt-5">
            New Password
          </label>

          <input
            type="password"
            value={newPassword}
            onChange={(e) => {
              setNewPassword(e.target.value);
              setMessage("");
            }}
            placeholder="Enter new password"
            autoComplete="new-password"
            className="w-full border border-gray-300 rounded-lg
            px-4 py-3 mt-2
            focus:outline-none focus:border-blue-500"
          />


          {/* ================= CONFIRM PASSWORD ================= */}

          <label className="font-medium text-gray-700 block mt-5">
            Confirm Password
          </label>

          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setMessage("");
            }}
            placeholder="Confirm password"
            autoComplete="new-password"
            className="w-full border border-gray-300 rounded-lg
            px-4 py-3 mt-2
            focus:outline-none focus:border-blue-500"
          />


          {/* ================= SEND OTP ================= */}

          {!otpSent && (
            <button
              type="submit"
              className="w-full mt-6
              bg-blue-600 hover:bg-blue-700
              text-white py-3 rounded-lg
              font-semibold transition"
            >
              Send OTP
            </button>
          )}


          {/* ================= OTP ================= */}

          {otpSent && (
            <>
              <label className="font-medium text-gray-700 block mt-5">
                Enter OTP
              </label>

              <input
                type="text"
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value);
                  setMessage("");
                }}
                placeholder="Enter 6 digit OTP"
                maxLength={6}
                autoComplete="off"
                className="w-full border border-gray-300 rounded-lg
                px-4 py-3 mt-2
                focus:outline-none focus:border-blue-500"
              />


              {/* ================= SUBMIT ================= */}

              <button
                type="submit"
                className="w-full mt-5
                bg-green-600 hover:bg-green-700
                text-white py-3 rounded-lg
                font-semibold transition"
              >
                Submit
              </button>
            </>
          )}


          {/* ================= MESSAGE ================= */}

          {message && (
            <p
              className={`text-center mt-5 font-semibold ${
                message === "Password changed successfully!" ||
                message === "OTP sent successfully!"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}


          {/* ================= BACK TO LOGIN ================= */}

          <button
            type="button"
            onClick={() => navigate("/Login")}
            className="w-full mt-5 text-blue-600 hover:underline"
          >
            Back to Login
          </button>

        </form>

      </div>

    </div>
  );
};

export default ForgotPassword;