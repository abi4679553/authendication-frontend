import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    // Email and password empty
    if (!email.trim() || !password.trim()) {
      alert("All fields are required");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      console.log("Login response:", data);

      if (data.success) {
        alert("Login successful!");

        navigate("/home");
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.log("Login error:", error);

      alert("Backend connection failed");
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

        {/* Login Title */}

        <h1 className="text-3xl font-bold text-center text-gray-800">
          Login
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Login to your account
        </p>


        <form
          onSubmit={handleLogin}
          autoComplete="off"
          className="mt-8"
        >

          {/* Email */}

          <label className="font-medium text-gray-700">
            Email Address
          </label>

          <input
            type="email"
            name="login-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            autoComplete="off"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mt-2 focus:outline-none focus:border-blue-500"
          />


          {/* Password */}

          <label className="font-medium text-gray-700 block mt-5">
            Password
          </label>

          <input
            type="password"
            name="login-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="new-password"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mt-2 focus:outline-none focus:border-blue-500"
          />


          {/* Forgot Password */}

          <div className="text-right mt-3">

            <button
              type="button"
              onClick={() => navigate("/Forgot-Password")}
              className="text-blue-600 text-sm hover:underline"
            >
              Forgot Password?
            </button>

          </div>


          {/* Login Button */}

          <button onClick={ () => navigate("/Forgotpassword")}
            type="submit"
            className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            Login
          </button>


          {/* Create Account */}

          <p className="text-center mt-5 text-gray-600">

            Don't have an account?{" "}

            <button
              type="button"
              onClick={() => navigate("/Create-Account")}
              className="text-blue-600 font-semibold hover:underline"
            >
              Create Account
            </button>

          </p>

        </form>

      </div>

    </div>
  );
};

export default Login;