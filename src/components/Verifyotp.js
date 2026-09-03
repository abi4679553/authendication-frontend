import React, { useState } from "react";


const VerifyOtp = () => {

   

    const signupData = JSON.parse(
        localStorage.getItem("signupData")
    );

    const [enteredOTP, setEnteredOTP] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);


    const handleVerifyOtp = async () => {

        if (!enteredOTP) {
            setMessage("Please enter OTP");
            return;
        }

        try {

            setLoading(true);

            const response = await fetch(
                "http://localhost:5000/verify-otp",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        name: signupData?.name,
                        email: signupData?.email,
                        enteredOTP: enteredOTP,
                        password: signupData?.password,
                        contact: signupData?.contact,
                        age: signupData?.age,
                        gender: signupData?.gender,
                        address: signupData?.address,
                        city: signupData?.city,
                        state: signupData?.state,
                        role: signupData?.role

                    })
                }
            );


            const data = await response.json();

            console.log(data);


            if (data.success) {

                setMessage("Account created successfully!");

                // signup data remove
                localStorage.removeItem("signupData");

                // optional - login page
                // setTimeout(() => {
                //     navigate("/signin");
                // }, 2000);

            } else {

                setMessage(data.message || "Invalid OTP");

            }

        } catch (error) {

            console.log("Verify OTP Error:", error);

            setMessage("Server error");

        } finally {

            setLoading(false);

        }
    };


    return (
        <div className="min-h-screen bg-blue-50 flex items-center justify-center">

            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

                <h2 className="text-3xl font-bold text-center text-gray-800">
                    Verify OTP
                </h2>

                <p className="text-gray-500 text-center mt-2">
                    Enter the OTP sent to your email
                </p>


                <div className="mt-8">

                    <p className="font-medium mb-2">
                        Email Address
                    </p>

                    <input
                        type="email"
                        value={signupData?.email || ""}
                        readOnly
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-100"
                    />


                    <p className="font-medium mb-2 mt-5">
                        Enter OTP
                    </p>

                    <input
                        type="text"
                        maxLength="6"
                        placeholder="Enter 6 digit OTP"
                        value={enteredOTP}
                        onChange={(e) =>
                            setEnteredOTP(e.target.value)
                        }
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />


                    <button
                        onClick={handleVerifyOtp}
                        disabled={loading}
                        className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>


                    {message && (
                        <p
                            className={`text-center mt-5 font-semibold ${
                                message.includes("successfully")
                                    ? "text-green-600"
                                    : "text-red-600"
                            }`}
                        >
                            {message}
                        </p>
                    )}

                </div>

            </div>

        </div>
    );
};

export default VerifyOtp;