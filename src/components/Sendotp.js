import React from "react";
import React, { useEffect } from 'react';

const SendOtp = () => {
  const signupData = JSON.parse(
    localStorage.getItem("signupData")
  );


   useEffect(() => {
        fetch("http://localhost:5000/send-otp", {
            method: "POST",
        })
            .then((res) => res.json())
            .then((data) => {
                console.log(data);

                if (data.success) {
                    setForm(data.data);
                
                } else {
                    alert(data.message);
                }
            })
            .catch((err) => {
                console.log("Error in fetching data:", err);
            });
    }, []);


  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

        <p className="text-3xl font-bold text-center text-gray-800">
          Send OTP
        </p>

        <p className="text-gray-500 text-center mt-2">
          We will send an OTP to your email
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

          <button
            className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            Send OTP
          </button>

        </div>

      </div>

    </div>
  );
};

export default SendOtp;