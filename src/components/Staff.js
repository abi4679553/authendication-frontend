import React from "react";
import { useNavigate } from "react-router-dom";

const Staff = () => {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    sessionStorage.clear();

    alert("Logout successfully");

    navigate("/Login");
  };

  return (
    <div className="min-h-screen bg-gray-100">


      {/* ================= MAIN ================= */}
      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* Welcome */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600
          rounded-2xl p-7 text-white shadow-lg mb-8">

          <h2 className="text-3xl font-bold mb-2">
            Welcome, Staff! 👋
          </h2>

          <p className="text-blue-100">
            Manage your daily activities and staff tasks from here.
          </p>

        </div>


        {/* ================= STAT CARDS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
          gap-6 mb-8">

          {/* Students */}
          <div className="bg-white rounded-2xl p-6 shadow-md
            hover:shadow-lg transition">

            <div className="flex items-center justify-between mb-4">

              <div className="w-12 h-12 rounded-xl bg-blue-100
                flex items-center justify-center text-2xl">
                👨‍🎓
              </div>

              <span className="text-green-500 text-sm font-semibold">
                +5%
              </span>

            </div>

            <h3 className="text-gray-500 text-sm">
              Total Students
            </h3>

            <p className="text-3xl font-bold text-gray-800 mt-1">
              120
            </p>

          </div>


          {/* Attendance */}
          <div className="bg-white rounded-2xl p-6 shadow-md
            hover:shadow-lg transition">

            <div className="flex items-center justify-between mb-4">

              <div className="w-12 h-12 rounded-xl bg-green-100
                flex items-center justify-center text-2xl">
                📋
              </div>

              <span className="text-green-500 text-sm font-semibold">
                Today
              </span>

            </div>

            <h3 className="text-gray-500 text-sm">
              Attendance
            </h3>

            <p className="text-3xl font-bold text-gray-800 mt-1">
              92%
            </p>

          </div>


          {/* Leave */}
          <div className="bg-white rounded-2xl p-6 shadow-md
            hover:shadow-lg transition">

            <div className="flex items-center justify-between mb-4">

              <div className="w-12 h-12 rounded-xl bg-yellow-100
                flex items-center justify-center text-2xl">
                📝
              </div>

              <span className="text-yellow-600 text-sm font-semibold">
                Pending
              </span>

            </div>

            <h3 className="text-gray-500 text-sm">
              Leave Requests
            </h3>

            <p className="text-3xl font-bold text-gray-800 mt-1">
              8
            </p>

          </div>


          {/* Tasks */}
          <div className="bg-white rounded-2xl p-6 shadow-md
            hover:shadow-lg transition">

            <div className="flex items-center justify-between mb-4">

              <div className="w-12 h-12 rounded-xl bg-purple-100
                flex items-center justify-center text-2xl">
                ✅
              </div>

              <span className="text-purple-600 text-sm font-semibold">
                Active
              </span>

            </div>

            <h3 className="text-gray-500 text-sm">
              My Tasks
            </h3>

            <p className="text-3xl font-bold text-gray-800 mt-1">
              15
            </p>

          </div>

        </div>


        {/* ================= CONTENT GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">


          {/* ================= QUICK ACTIONS ================= */}
          <div className="lg:col-span-1 bg-white rounded-2xl
            shadow-md p-6">

            <h2 className="text-xl font-bold text-gray-800 mb-5">
              Quick Actions
            </h2>

            <div className="space-y-3">

              <button
                className="w-full flex items-center gap-4
                p-4 rounded-xl bg-blue-50
                hover:bg-blue-100 transition text-left"
              >

                <span className="w-10 h-10 rounded-lg bg-blue-600
                  text-white flex items-center justify-center">
                  👨‍🎓
                </span>

                <div>
                  <p className="font-semibold text-gray-800">
                    View Students
                  </p>

                  <p className="text-sm text-gray-500">
                    Manage student details
                  </p>
                </div>

              </button>


              <button
                className="w-full flex items-center gap-4
                p-4 rounded-xl bg-green-50
                hover:bg-green-100 transition text-left"
              >

                <span className="w-10 h-10 rounded-lg bg-green-600
                  text-white flex items-center justify-center">
                  📋
                </span>

                <div>
                  <p className="font-semibold text-gray-800">
                    Attendance
                  </p>

                  <p className="text-sm text-gray-500">
                    Mark student attendance
                  </p>
                </div>

              </button>


              <button
                className="w-full flex items-center gap-4
                p-4 rounded-xl bg-yellow-50
                hover:bg-yellow-100 transition text-left"
              >

                <span className="w-10 h-10 rounded-lg bg-yellow-500
                  text-white flex items-center justify-center">
                  📝
                </span>

                <div>
                  <p className="font-semibold text-gray-800">
                    Leave Requests
                  </p>

                  <p className="text-sm text-gray-500">
                    Check pending requests
                  </p>
                </div>

              </button>


              <button
                className="w-full flex items-center gap-4
                p-4 rounded-xl bg-purple-50
                hover:bg-purple-100 transition text-left"
              >

                <span className="w-10 h-10 rounded-lg bg-purple-600
                  text-white flex items-center justify-center">
                  📊
                </span>

                <div>
                  <p className="font-semibold text-gray-800">
                    Reports
                  </p>

                  <p className="text-sm text-gray-500">
                    View staff reports
                  </p>
                </div>

              </button>

            </div>

          </div>


          {/* ================= RECENT ACTIVITIES ================= */}
          <div className="lg:col-span-2 bg-white rounded-2xl
            shadow-md p-6">

            <div className="flex items-center justify-between mb-5">

              <h2 className="text-xl font-bold text-gray-800">
                Recent Activities
              </h2>

              <button
                className="text-blue-600 font-medium
                hover:underline"
              >
                View All
              </button>

            </div>


            <div className="space-y-4">

              {/* Activity 1 */}
              <div className="flex items-center gap-4 p-4
                bg-gray-50 rounded-xl">

                <div className="w-11 h-11 rounded-full bg-green-100
                  flex items-center justify-center">
                  ✅
                </div>

                <div className="flex-1">

                  <p className="font-semibold text-gray-800">
                    Attendance updated
                  </p>

                  <p className="text-sm text-gray-500">
                    Today's student attendance was updated.
                  </p>

                </div>

                <span className="text-xs text-gray-400">
                  10 min ago
                </span>

              </div>


              {/* Activity 2 */}
              <div className="flex items-center gap-4 p-4
                bg-gray-50 rounded-xl">

                <div className="w-11 h-11 rounded-full bg-blue-100
                  flex items-center justify-center">
                  👨‍🎓
                </div>

                <div className="flex-1">

                  <p className="font-semibold text-gray-800">
                    Student information updated
                  </p>

                  <p className="text-sm text-gray-500">
                    Student details have been updated.
                  </p>

                </div>

                <span className="text-xs text-gray-400">
                  1 hour ago
                </span>

              </div>


              {/* Activity 3 */}
              <div className="flex items-center gap-4 p-4
                bg-gray-50 rounded-xl">

                <div className="w-11 h-11 rounded-full bg-yellow-100
                  flex items-center justify-center">
                  📝
                </div>

                <div className="flex-1">

                  <p className="font-semibold text-gray-800">
                    New leave request
                  </p>

                  <p className="text-sm text-gray-500">
                    A new student leave request is waiting.
                  </p>

                </div>

                <span className="text-xs text-gray-400">
                  2 hours ago
                </span>

              </div>


              {/* Activity 4 */}
              <div className="flex items-center gap-4 p-4
                bg-gray-50 rounded-xl">

                <div className="w-11 h-11 rounded-full bg-purple-100
                  flex items-center justify-center">
                  📊
                </div>

                <div className="flex-1">

                  <p className="font-semibold text-gray-800">
                    Report generated
                  </p>

                  <p className="text-sm text-gray-500">
                    Monthly staff report was generated.
                  </p>

                </div>

                <span className="text-xs text-gray-400">
                  Yesterday
                </span>

              </div>

            </div>

          </div>

        </div>


        {/* ================= PROFILE SECTION ================= */}
        <div className="mt-8 bg-white rounded-2xl shadow-md p-6">

          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Staff Profile
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div>
              <p className="text-sm text-gray-500 mb-1">
                Name
              </p>

              <p className="font-semibold text-gray-800">
                Staff Member
              </p>
            </div>


            <div>
              <p className="text-sm text-gray-500 mb-1">
                Role
              </p>

              <p className="font-semibold text-gray-800">
                Staff
              </p>
            </div>


            <div>
              <p className="text-sm text-gray-500 mb-1">
                Status
              </p>

              <span className="inline-flex px-3 py-1 rounded-full
                bg-green-100 text-green-700 text-sm font-semibold">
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
            © 2026 Staff Portal. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
};

export default Staff;