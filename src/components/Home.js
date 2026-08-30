import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">

      <p className="text-4xl font-bold text-gray-800">
        Welcome to MyWebsite
      </p>

      <p className="text-lg text-gray-500 mt-4">
        Simple, Secure and Easy to Use
      </p>

      <p className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-lg cursor-pointer hover:bg-blue-600">
        Get Started
      </p>

    </div>
  );
};

export default Home;