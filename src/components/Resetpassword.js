import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {

    const navigate = useNavigate();

    // Backend URL
    const BeURL = "http://localhost:5000";

    const [formData, setFormData] = useState({
        email: "",
        otp: "",
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [otpLoading, setOtpLoading] = useState(false);
    const [resetLoading, setResetLoading] = useState(false);


    // ==========================
    // SEND OTP
    // ==========================
    const handleSendOtp = async () => {

        if (!formData.email) {
            alert("Please enter your email");
            return;
        }

        try {

            setOtpLoading(true);

            const res = await fetch(`${BeURL}/send-otp`, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: formData.email,
                    purpose: "resetPassword"
                })
            });

            const result = await res.json();

            console.log("SEND OTP RESULT:", result);

            if (result.success) {

                alert("OTP sent successfully to your email");

            } else {

                if (
                    result.message === "Account nil" ||
                    result.message === "User not found" ||
                    result.message === "Email not registered"
                ) {

                    alert(
                        "Account not created. Please create an account first."
                    );

                    navigate("/createaccount");

                } else {

                    alert(result.message);

                }
            }

        } catch (error) {

            console.log("SEND OTP ERROR:", error);

            alert("Unable to connect to server");

        } finally {

            setOtpLoading(false);

        }
    };


    // ==========================
    // HANDLE INPUT
    // ==========================
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


    // ==========================
    // RESET PASSWORD
    // ==========================
    const handleSubmit = async (e) => {

        e.preventDefault();

        const {
            email,
            otp,
            currentPassword,
            newPassword,
            confirmPassword
        } = formData;


        // Check all fields
        if (
            !email ||
            !otp ||
            !currentPassword ||
            !newPassword ||
            !confirmPassword
        ) {

            alert("All fields are required");
            return;

        }


        // Check password
        if (newPassword !== confirmPassword) {

            alert("New password and confirm password do not match");
            return;

        }


        try {

            setResetLoading(true);

            const res = await fetch(`${BeURL}/reset-password`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: email,
                    otp: otp,
                    currentPassword: currentPassword,
                    newPassword: newPassword,
                    confirmPassword: confirmPassword
                })

            });


            const result = await res.json();

            console.log("RESET RESULT:", result);


            if (result.success) {

                alert(
                    "OTP verified successfully. Password reset successfully."
                );

                navigate("/login");

            } else {

                alert(result.message);

            }

        } catch (error) {

            console.log("RESET ERROR:", error);

            alert("Unable to connect to server");

        } finally {

            setResetLoading(false);

        }
    };


    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white p-8 rounded-lg shadow-md w-96">

                {/* TITLE */}

                <h2 className="text-2xl font-bold text-center mb-2">
                    Reset Password
                </h2>

                <p className="text-center text-gray-500 mb-6">
                    Enter your details to reset your password
                </p>


                <form onSubmit={handleSubmit}>


                    {/* EMAIL */}

                    <label className="block mb-2">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                        className="w-full border p-2 rounded mb-4"
                    />


                    {/* SEND OTP */}

                    <button
                        type="button"
                        onClick={handleSendOtp}
                        disabled={otpLoading}
                        className="w-full bg-blue-600 text-white p-2 rounded mb-4"
                    >
                        {otpLoading
                            ? "Sending..."
                            : "Send OTP"}
                    </button>


                    {/* OTP */}

                    <label className="block mb-2">
                        OTP
                    </label>

                    <input
                        type="text"
                        name="otp"
                        value={formData.otp}
                        onChange={handleChange}
                        placeholder="Enter OTP"
                        maxLength="6"
                        required
                        className="w-full border p-2 rounded mb-4"
                    />


                    {/* CURRENT PASSWORD */}

                    <label className="block mb-2">
                        Current Password
                    </label>

                    <input
                        type="password"
                        name="currentPassword"
                        value={formData.currentPassword}
                        onChange={handleChange}
                        placeholder="Enter current password"
                        required
                        className="w-full border p-2 rounded mb-4"
                    />


                    {/* NEW PASSWORD */}

                    <label className="block mb-2">
                        New Password
                    </label>

                    <input
                        type="password"
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handleChange}
                        placeholder="Enter new password"
                        required
                        className="w-full border p-2 rounded mb-4"
                    />


                    {/* CONFIRM PASSWORD */}

                    <label className="block mb-2">
                        Confirm Password
                    </label>

                    <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm new password"
                        required
                        className="w-full border p-2 rounded mb-6"
                    />


                    {/* RESET PASSWORD */}

                    <button
                        type="submit"
                        disabled={resetLoading}
                        className="w-full bg-green-600 text-white p-2 rounded"
                    >
                        {resetLoading
                            ? "Processing..."
                            : "Reset Password"}
                    </button>


                    {/* CREATE ACCOUNT */}

                    <p className="text-center text-gray-500 mt-5">
                        Don't have an account?
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/createaccount")}
                        className="w-full bg-gray-700 text-white p-2 rounded mt-2"
                    >
                        Create Account
                    </button>

                </form>

            </div>

        </div>
    );
};

export default ResetPassword;