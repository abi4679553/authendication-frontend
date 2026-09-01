import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");

  const [otpSent, setOtpSent] = useState(false);

  // Send OTP
  const handleSendOtp = (e) => {
    e.preventDefault();

    if (
      !email.trim() ||
      !newPassword.trim() ||
      !confirmPassword.trim()
    ) {
      alert("All fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Invalid password");
      return;
    }

    // Temporary OTP for frontend testing
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();

    setGeneratedOtp(newOtp);
    setOtpSent(true);

    console.log("OTP:", newOtp);

    alert("OTP sent successfully!");
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !email.trim() ||
      !newPassword.trim() ||
      !confirmPassword.trim() ||
      !otp.trim()
    ) {
      alert("All fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Invalid password");
      return;
    }

    if (otp !== generatedOtp) {
      alert("Invalid OTP");
      return;
    }

    // Save password temporarily for login testing
    localStorage.setItem(
      "forgotPasswordData",
      JSON.stringify({
        email: email,
        password: confirmPassword,
      })
    );

    alert("Password changed successfully!");

    navigate("/Login");
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-bold text-center text-gray-800">
          Forgot Password
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Reset your password
        </p>

        <form
          onSubmit={handleSubmit}
          autoComplete="off"
          className="mt-8"
        >

          {/* Email */}

          <label className="font-medium text-gray-700">
            Email Address
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            autoComplete="off"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mt-2 focus:outline-none focus:border-blue-500"
          />

          {/* New Password */}

          <label className="font-medium text-gray-700 block mt-5">
            New Password
          </label>

          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
            autoComplete="new-password"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mt-2 focus:outline-none focus:border-blue-500"
          />

          {/* Confirm Password */}

          <label className="font-medium text-gray-700 block mt-5">
            Confirm Password
          </label>

          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
            autoComplete="new-password"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mt-2 focus:outline-none focus:border-blue-500"
          />

          {/* Send OTP */}

          {!otpSent && (
            <button
              type="button"
              onClick={handleSendOtp}
              className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
            >
              Send OTP
            </button>
          )}

          {/* OTP */}

          {otpSent && (
            <>
              <label className="font-medium text-gray-700 block mt-5">
                Enter OTP
              </label>

              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter 6 digit OTP"
                maxLength={6}
                autoComplete="off"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 mt-2 focus:outline-none focus:border-blue-500"
              />

              {/* Submit */}

              <button
                type="submit"
                className="w-full mt-5 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
              >
                Submit
              </button>
            </>
          )}

          {/* Back to Login */}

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