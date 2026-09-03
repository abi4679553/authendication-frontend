import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    // Check all fields
    if (!email.trim() || !password.trim()) {
      setMessage("All fields are required");
      return;
    }

    try {

      const response = await fetch("http://localhost:5000/login", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        credentials: "include",

        body: JSON.stringify({
          email: email.trim(),
          password: password,
        }),
      });

      const data = await response.json();

      console.log("Login response:", data);

      if (data.success) {

        setMessage("Login successfully");

        const role = data.data?.role;

        console.log("User role:", role);

        // Check role
        if (!role) {
          alert("Role not found");
          return;
        }

        const userRole = role.toString().toLowerCase();

        if (userRole === "staff") {

          navigate("/Staff");

        } else if (userRole === "admin") {

          navigate("/Admin");

        } else if (userRole === "student") {

          navigate("/Student");

        } else {

          alert("Invalid role: " + role);

        }

      } else {

        setMessage(data.message);

      }

    } catch (error) {

      console.log("Login error:", error);

      setMessage("Backend connection failed");

    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Login
        </h2>

        <form onSubmit={handleLogin}>

          {/* Email */}
          <div className="mb-5">

            <label className="block text-gray-700 font-medium mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage("");
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg
              outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* Password */}
          <div className="mb-6">

            <label className="block text-gray-700 font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setMessage("");
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg
              outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* Forgot Password */}
          <div className="text-right mt-3">

            <button
              type="button"
              onClick={() => navigate("/Forgot-Password")}
              className="text-blue-600 hover:underline font-medium p-1"
            >
              Forgot Password
            </button>

          </div>

          {/* Reset Password */}
          <div className="text-right mt-3">

            <button
              type="button"
              onClick={() => navigate("/reset-Password")}
              className="text-blue-600 hover:underline font-medium p-1"
            >
              Reset Password
            </button>

          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg
            font-semibold text-lg hover:bg-blue-700 transition"
          >
            Login
          </button>

        </form>

        {/* Message */}
        {message && (
          <p
            className={`text-center mt-5 font-semibold ${
              message === "Login successfully"
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

      </div>

    </div>
  );
};

export default Login;