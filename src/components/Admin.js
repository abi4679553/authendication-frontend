import React from "react";
import { useNavigate } from "react-router-dom";

const Admin = () => {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    sessionStorage.clear();

    alert("Logout successfully");

    navigate("/Login");
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ================= HEADER ================= */}
      <header className="bg-white shadow-md">

        <div className="max-w-7xl mx-auto px-6 py-4">

          <div className="flex items-center justify-between">

            {/* Logo */}
            <div>

              <h1 className="text-2xl font-bold text-blue-600">
                Admin Portal
              </h1>

              <p className="text-sm text-gray-500">
                Administration Management System
              </p>

            </div>


            {/* Right Side */}
            <div className="flex items-center gap-5">

              <div className="text-right hidden sm:block">

                <p className="font-semibold text-gray-800">
                  Administrator
                </p>

                <p className="text-sm text-gray-500">
                  Admin
                </p>

              </div>


              {/* Profile */}
              <div
                className="w-11 h-11 rounded-full bg-blue-600
                text-white flex items-center justify-center
                font-bold text-lg"
              >
                A
              </div>


              {/* Logout */}
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2
                rounded-lg font-medium hover:bg-red-600
                transition"
              >
                Logout
              </button>

            </div>

          </div>

        </div>

      </header>


      {/* ================= MAIN ================= */}
      <main className="max-w-7xl mx-auto px-6 py-8">


        {/* ================= WELCOME ================= */}
        <div
          className="bg-gradient-to-r from-blue-600 to-indigo-600
          rounded-2xl p-7 text-white shadow-lg mb-8"
        >

          <h2 className="text-3xl font-bold mb-2">
            Welcome, Administrator! 👋
          </h2>

          <p className="text-blue-100">
            Manage users, staff, students and system activities
            from your admin dashboard.
          </p>

        </div>


        {/* ================= STAT CARDS ================= */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-4 gap-6 mb-8"
        >

          {/* Total Students */}
          <div
            className="bg-white rounded-2xl p-6 shadow-md
            hover:shadow-lg transition"
          >

            <div className="flex items-center justify-between mb-4">

              <div
                className="w-12 h-12 rounded-xl bg-blue-100
                flex items-center justify-center text-2xl"
              >
                🎓
              </div>

              <span className="text-green-500 text-sm font-semibold">
                Active
              </span>

            </div>

            <h3 className="text-gray-500 text-sm">
              Total Students
            </h3>

            <p className="text-3xl font-bold text-gray-800 mt-1">
              250
            </p>

          </div>


          {/* Total Staff */}
          <div
            className="bg-white rounded-2xl p-6 shadow-md
            hover:shadow-lg transition"
          >

            <div className="flex items-center justify-between mb-4">

              <div
                className="w-12 h-12 rounded-xl bg-green-100
                flex items-center justify-center text-2xl"
              >
                👨‍🏫
              </div>

              <span className="text-green-500 text-sm font-semibold">
                Active
              </span>

            </div>

            <h3 className="text-gray-500 text-sm">
              Total Staff
            </h3>

            <p className="text-3xl font-bold text-gray-800 mt-1">
              35
            </p>

          </div>


          {/* Total Users */}
          <div
            className="bg-white rounded-2xl p-6 shadow-md
            hover:shadow-lg transition"
          >

            <div className="flex items-center justify-between mb-4">

              <div
                className="w-12 h-12 rounded-xl bg-purple-100
                flex items-center justify-center text-2xl"
              >
                👥
              </div>

              <span className="text-purple-600 text-sm font-semibold">
                Registered
              </span>

            </div>

            <h3 className="text-gray-500 text-sm">
              Total Users
            </h3>

            <p className="text-3xl font-bold text-gray-800 mt-1">
              285
            </p>

          </div>


          {/* Pending Requests */}
          <div
            className="bg-white rounded-2xl p-6 shadow-md
            hover:shadow-lg transition"
          >

            <div className="flex items-center justify-between mb-4">

              <div
                className="w-12 h-12 rounded-xl bg-yellow-100
                flex items-center justify-center text-2xl"
              >
                📝
              </div>

              <span className="text-yellow-600 text-sm font-semibold">
                Pending
              </span>

            </div>

            <h3 className="text-gray-500 text-sm">
              Pending Requests
            </h3>

            <p className="text-3xl font-bold text-gray-800 mt-1">
              12
            </p>

          </div>

        </div>


        {/* ================= CONTENT GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">


          {/* ================= QUICK ACTIONS ================= */}
          <div
            className="lg:col-span-1 bg-white rounded-2xl
            shadow-md p-6"
          >

            <h2 className="text-xl font-bold text-gray-800 mb-5">
              Quick Actions
            </h2>


            <div className="space-y-3">


              {/* Manage Students */}
              <button
                className="w-full flex items-center gap-4
                p-4 rounded-xl bg-blue-50
                hover:bg-blue-100 transition text-left"
              >

                <span
                  className="w-10 h-10 rounded-lg bg-blue-600
                  text-white flex items-center justify-center"
                >
                  🎓
                </span>

                <div>

                  <p className="font-semibold text-gray-800">
                    Manage Students
                  </p>

                  <p className="text-sm text-gray-500">
                    Add, edit and manage students
                  </p>

                </div>

              </button>


              {/* Manage Staff */}
              <button
                className="w-full flex items-center gap-4
                p-4 rounded-xl bg-green-50
                hover:bg-green-100 transition text-left"
              >

                <span
                  className="w-10 h-10 rounded-lg bg-green-600
                  text-white flex items-center justify-center"
                >
                  👨‍🏫
                </span>

                <div>

                  <p className="font-semibold text-gray-800">
                    Manage Staff
                  </p>

                  <p className="text-sm text-gray-500">
                    Manage staff members
                  </p>

                </div>

              </button>


              {/* Manage Users */}
              <button
                className="w-full flex items-center gap-4
                p-4 rounded-xl bg-purple-50
                hover:bg-purple-100 transition text-left"
              >

                <span
                  className="w-10 h-10 rounded-lg bg-purple-600
                  text-white flex items-center justify-center"
                >
                  👥
                </span>

                <div>

                  <p className="font-semibold text-gray-800">
                    Manage Users
                  </p>

                  <p className="text-sm text-gray-500">
                    View all registered users
                  </p>

                </div>

              </button>


              {/* Reports */}
              <button
                className="w-full flex items-center gap-4
                p-4 rounded-xl bg-yellow-50
                hover:bg-yellow-100 transition text-left"
              >

                <span
                  className="w-10 h-10 rounded-lg bg-yellow-500
                  text-white flex items-center justify-center"
                >
                  📊
                </span>

                <div>

                  <p className="font-semibold text-gray-800">
                    Reports
                  </p>

                  <p className="text-sm text-gray-500">
                    View system reports
                  </p>

                </div>

              </button>


              {/* Settings */}
              <button
                className="w-full flex items-center gap-4
                p-4 rounded-xl bg-gray-50
                hover:bg-gray-100 transition text-left"
              >

                <span
                  className="w-10 h-10 rounded-lg bg-gray-600
                  text-white flex items-center justify-center"
                >
                  ⚙️
                </span>

                <div>

                  <p className="font-semibold text-gray-800">
                    Settings
                  </p>

                  <p className="text-sm text-gray-500">
                    Manage system settings
                  </p>

                </div>

              </button>

            </div>

          </div>


          {/* ================= RECENT USERS ================= */}
          <div
            className="lg:col-span-2 bg-white rounded-2xl
            shadow-md p-6"
          >

            <div className="flex items-center justify-between mb-5">

              <h2 className="text-xl font-bold text-gray-800">
                Recent Users
              </h2>

              <button
                className="text-blue-600 font-medium
                hover:underline"
              >
                View All
              </button>

            </div>


            <div className="space-y-4">


              {/* User 1 */}
              <div
                className="flex items-center gap-4 p-4
                bg-gray-50 rounded-xl"
              >

                <div
                  className="w-11 h-11 rounded-full bg-blue-600
                  text-white flex items-center justify-center
                  font-bold"
                >
                  S
                </div>

                <div className="flex-1">

                  <p className="font-semibold text-gray-800">
                    Student User
                  </p>

                  <p className="text-sm text-gray-500">
                    student@example.com
                  </p>

                </div>

                <span
                  className="px-3 py-1 rounded-full
                  bg-blue-100 text-blue-700
                  text-sm font-medium"
                >
                  Student
                </span>

              </div>


              {/* User 2 */}
              <div
                className="flex items-center gap-4 p-4
                bg-gray-50 rounded-xl"
              >

                <div
                  className="w-11 h-11 rounded-full bg-green-600
                  text-white flex items-center justify-center
                  font-bold"
                >
                  S
                </div>

                <div className="flex-1">

                  <p className="font-semibold text-gray-800">
                    Staff User
                  </p>

                  <p className="text-sm text-gray-500">
                    staff@example.com
                  </p>

                </div>

                <span
                  className="px-3 py-1 rounded-full
                  bg-green-100 text-green-700
                  text-sm font-medium"
                >
                  Staff
                </span>

              </div>


              {/* User 3 */}
              <div
                className="flex items-center gap-4 p-4
                bg-gray-50 rounded-xl"
              >

                <div
                  className="w-11 h-11 rounded-full bg-purple-600
                  text-white flex items-center justify-center
                  font-bold"
                >
                  A
                </div>

                <div className="flex-1">

                  <p className="font-semibold text-gray-800">
                    Admin User
                  </p>

                  <p className="text-sm text-gray-500">
                    admin@example.com
                  </p>

                </div>

                <span
                  className="px-3 py-1 rounded-full
                  bg-purple-100 text-purple-700
                  text-sm font-medium"
                >
                  Admin
                </span>

              </div>


              {/* User 4 */}
              <div
                className="flex items-center gap-4 p-4
                bg-gray-50 rounded-xl"
              >

                <div
                  className="w-11 h-11 rounded-full bg-orange-500
                  text-white flex items-center justify-center
                  font-bold"
                >
                  S
                </div>

                <div className="flex-1">

                  <p className="font-semibold text-gray-800">
                    Student User 2
                  </p>

                  <p className="text-sm text-gray-500">
                    student2@example.com
                  </p>

                </div>

                <span
                  className="px-3 py-1 rounded-full
                  bg-blue-100 text-blue-700
                  text-sm font-medium"
                >
                  Student
                </span>

              </div>

            </div>

          </div>

        </div>


        {/* ================= SYSTEM ACTIVITY ================= */}
        <div className="mt-8 bg-white rounded-2xl shadow-md p-6">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-xl font-bold text-gray-800">
              Recent System Activities
            </h2>

            <button
              className="text-blue-600 font-medium
              hover:underline"
            >
              View All
            </button>

          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


            {/* Activity 1 */}
            <div
              className="flex items-center gap-4 p-4
              bg-gray-50 rounded-xl"
            >

              <div
                className="w-11 h-11 rounded-full bg-green-100
                flex items-center justify-center"
              >
                ✅
              </div>

              <div>

                <p className="font-semibold text-gray-800">
                  New student registered
                </p>

                <p className="text-sm text-gray-500">
                  A new student account was created.
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  10 minutes ago
                </p>

              </div>

            </div>


            {/* Activity 2 */}
            <div
              className="flex items-center gap-4 p-4
              bg-gray-50 rounded-xl"
            >

              <div
                className="w-11 h-11 rounded-full bg-blue-100
                flex items-center justify-center"
              >
                👨‍🏫
              </div>

              <div>

                <p className="font-semibold text-gray-800">
                  Staff account updated
                </p>

                <p className="text-sm text-gray-500">
                  Staff information was updated.
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  1 hour ago
                </p>

              </div>

            </div>


            {/* Activity 3 */}
            <div
              className="flex items-center gap-4 p-4
              bg-gray-50 rounded-xl"
            >

              <div
                className="w-11 h-11 rounded-full bg-yellow-100
                flex items-center justify-center"
              >
                📝
              </div>

              <div>

                <p className="font-semibold text-gray-800">
                  Leave request received
                </p>

                <p className="text-sm text-gray-500">
                  A new leave request is pending.
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  2 hours ago
                </p>

              </div>

            </div>


            {/* Activity 4 */}
            <div
              className="flex items-center gap-4 p-4
              bg-gray-50 rounded-xl"
            >

              <div
                className="w-11 h-11 rounded-full bg-purple-100
                flex items-center justify-center"
              >
                🔐
              </div>

              <div>

                <p className="font-semibold text-gray-800">
                  Admin login
                </p>

                <p className="text-sm text-gray-500">
                  Administrator logged into the system.
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  Today
                </p>

              </div>

            </div>

          </div>

        </div>


        {/* ================= SYSTEM STATUS ================= */}
        <div className="mt-8 bg-white rounded-2xl shadow-md p-6">

          <h2 className="text-xl font-bold text-gray-800 mb-6">
            System Status
          </h2>


          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">


            {/* Backend */}
            <div className="border rounded-xl p-5">

              <div className="flex items-center justify-between">

                <div>

                  <p className="font-semibold text-gray-800">
                    Backend Server
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    Port 5000
                  </p>

                </div>

                <span
                  className="px-3 py-1 rounded-full
                  bg-green-100 text-green-700
                  text-sm font-semibold"
                >
                  Online
                </span>

              </div>

            </div>


            {/* Database */}
            <div className="border rounded-xl p-5">

              <div className="flex items-center justify-between">

                <div>

                  <p className="font-semibold text-gray-800">
                    Database
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    MongoDB
                  </p>

                </div>

                <span
                  className="px-3 py-1 rounded-full
                  bg-green-100 text-green-700
                  text-sm font-semibold"
                >
                  Connected
                </span>

              </div>

            </div>


            {/* Application */}
            <div className="border rounded-xl p-5">

              <div className="flex items-center justify-between">

                <div>

                  <p className="font-semibold text-gray-800">
                    Application
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    React Frontend
                  </p>

                </div>

                <span
                  className="px-3 py-1 rounded-full
                  bg-green-100 text-green-700
                  text-sm font-semibold"
                >
                  Running
                </span>

              </div>

            </div>

          </div>

        </div>


        {/* ================= ADMIN PROFILE ================= */}
        <div className="mt-8 bg-white rounded-2xl shadow-md p-6">

          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Admin Profile
          </h2>


          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

            <div>

              <p className="text-sm text-gray-500 mb-1">
                Name
              </p>

              <p className="font-semibold text-gray-800">
                Administrator
              </p>

            </div>


            <div>

              <p className="text-sm text-gray-500 mb-1">
                Role
              </p>

              <p className="font-semibold text-gray-800">
                Admin
              </p>

            </div>


            <div>

              <p className="text-sm text-gray-500 mb-1">
                Access
              </p>

              <p className="font-semibold text-gray-800">
                Full Access
              </p>

            </div>


            <div>

              <p className="text-sm text-gray-500 mb-1">
                Status
              </p>

              <span
                className="inline-flex px-3 py-1 rounded-full
                bg-green-100 text-green-700
                text-sm font-semibold"
              >
                Active
              </span>

            </div>

          </div>

        </div>

      </main>


      {/* ================= FOOTER ================= */}
      <footer className="bg-white border-t mt-8">

        <div className="max-w-7xl mx-auto px-6 py-5">

          <p className="text-center text-sm text-gray-500">
            © 2026 Admin Portal. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
};

export default Admin;