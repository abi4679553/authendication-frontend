import React from "react";
import { useNavigate } from "react-router-dom";

const Student = () => {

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
        <div
          className="bg-gradient-to-r from-blue-600 to-indigo-600
          rounded-2xl p-7 text-white shadow-lg mb-8"
        >

          <h2 className="text-3xl font-bold mb-2">
            Welcome, Student! 👋
          </h2>

          <p className="text-blue-100">
            Manage your academic activities from your dashboard.
          </p>

        </div>


        {/* ================= STAT CARDS ================= */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-4 gap-6 mb-8"
        >

          {/* Attendance */}
          <div
            className="bg-white rounded-2xl p-6 shadow-md
            hover:shadow-lg transition"
          >

            <div className="flex items-center justify-between mb-4">

              <div
                className="w-12 h-12 rounded-xl bg-blue-100
                flex items-center justify-center text-2xl"
              >
                📋
              </div>

              <span className="text-green-500 text-sm font-semibold">
                Good
              </span>

            </div>

            <h3 className="text-gray-500 text-sm">
              Attendance
            </h3>

            <p className="text-3xl font-bold text-gray-800 mt-1">
              92%
            </p>

          </div>


          {/* Assignments */}
          <div
            className="bg-white rounded-2xl p-6 shadow-md
            hover:shadow-lg transition"
          >

            <div className="flex items-center justify-between mb-4">

              <div
                className="w-12 h-12 rounded-xl bg-green-100
                flex items-center justify-center text-2xl"
              >
                📚
              </div>

              <span className="text-green-500 text-sm font-semibold">
                Active
              </span>

            </div>

            <h3 className="text-gray-500 text-sm">
              Assignments
            </h3>

            <p className="text-3xl font-bold text-gray-800 mt-1">
              12
            </p>

          </div>


          {/* Exams */}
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
                Upcoming
              </span>

            </div>

            <h3 className="text-gray-500 text-sm">
              Upcoming Exams
            </h3>

            <p className="text-3xl font-bold text-gray-800 mt-1">
              3
            </p>

          </div>


          {/* CGPA */}
          <div
            className="bg-white rounded-2xl p-6 shadow-md
            hover:shadow-lg transition"
          >

            <div className="flex items-center justify-between mb-4">

              <div
                className="w-12 h-12 rounded-xl bg-purple-100
                flex items-center justify-center text-2xl"
              >
                🎓
              </div>

              <span className="text-purple-600 text-sm font-semibold">
                Excellent
              </span>

            </div>

            <h3 className="text-gray-500 text-sm">
              CGPA
            </h3>

            <p className="text-3xl font-bold text-gray-800 mt-1">
              8.6
            </p>

          </div>

        </div>


        {/* ================= CONTENT ================= */}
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

              {/* Profile */}
              <button
                className="w-full flex items-center gap-4
                p-4 rounded-xl bg-blue-50
                hover:bg-blue-100 transition text-left"
              >

                <span
                  className="w-10 h-10 rounded-lg bg-blue-600
                  text-white flex items-center justify-center"
                >
                  👤
                </span>

                <div>

                  <p className="font-semibold text-gray-800">
                    My Profile
                  </p>

                  <p className="text-sm text-gray-500">
                    View your profile
                  </p>

                </div>

              </button>


              {/* Attendance */}
              <button
                className="w-full flex items-center gap-4
                p-4 rounded-xl bg-green-50
                hover:bg-green-100 transition text-left"
              >

                <span
                  className="w-10 h-10 rounded-lg bg-green-600
                  text-white flex items-center justify-center"
                >
                  📋
                </span>

                <div>

                  <p className="font-semibold text-gray-800">
                    Attendance
                  </p>

                  <p className="text-sm text-gray-500">
                    Check your attendance
                  </p>

                </div>

              </button>


              {/* Assignments */}
              <button
                className="w-full flex items-center gap-4
                p-4 rounded-xl bg-yellow-50
                hover:bg-yellow-100 transition text-left"
              >

                <span
                  className="w-10 h-10 rounded-lg bg-yellow-500
                  text-white flex items-center justify-center"
                >
                  📚
                </span>

                <div>

                  <p className="font-semibold text-gray-800">
                    Assignments
                  </p>

                  <p className="text-sm text-gray-500">
                    View your assignments
                  </p>

                </div>

              </button>


              {/* Results */}
              <button
                className="w-full flex items-center gap-4
                p-4 rounded-xl bg-purple-50
                hover:bg-purple-100 transition text-left"
              >

                <span
                  className="w-10 h-10 rounded-lg bg-purple-600
                  text-white flex items-center justify-center"
                >
                  📊
                </span>

                <div>

                  <p className="font-semibold text-gray-800">
                    Results
                  </p>

                  <p className="text-sm text-gray-500">
                    View your academic results
                  </p>

                </div>

              </button>

            </div>

          </div>


          {/* ================= UPCOMING EXAMS ================= */}
          <div
            className="lg:col-span-2 bg-white rounded-2xl
            shadow-md p-6"
          >

            <div className="flex items-center justify-between mb-5">

              <h2 className="text-xl font-bold text-gray-800">
                Upcoming Exams
              </h2>

              <button
                className="text-blue-600 font-medium
                hover:underline"
              >
                View All
              </button>

            </div>


            <div className="space-y-4">

              {/* Exam 1 */}
              <div
                className="flex items-center gap-4 p-4
                bg-gray-50 rounded-xl"
              >

                <div
                  className="w-12 h-12 rounded-xl bg-blue-100
                  flex items-center justify-center text-xl"
                >
                  📝
                </div>

                <div className="flex-1">

                  <p className="font-semibold text-gray-800">
                    Mathematics
                  </p>

                  <p className="text-sm text-gray-500">
                    Semester Examination
                  </p>

                </div>

                <div className="text-right">

                  <p className="font-semibold text-gray-800">
                    10 Sep
                  </p>

                  <p className="text-sm text-gray-500">
                    10:00 AM
                  </p>

                </div>

              </div>


              {/* Exam 2 */}
              <div
                className="flex items-center gap-4 p-4
                bg-gray-50 rounded-xl"
              >

                <div
                  className="w-12 h-12 rounded-xl bg-green-100
                  flex items-center justify-center text-xl"
                >
                  💻
                </div>

                <div className="flex-1">

                  <p className="font-semibold text-gray-800">
                    Computer Science
                  </p>

                  <p className="text-sm text-gray-500">
                    Practical Examination
                  </p>

                </div>

                <div className="text-right">

                  <p className="font-semibold text-gray-800">
                    15 Sep
                  </p>

                  <p className="text-sm text-gray-500">
                    2:00 PM
                  </p>

                </div>

              </div>


              {/* Exam 3 */}
              <div
                className="flex items-center gap-4 p-4
                bg-gray-50 rounded-xl"
              >

                <div
                  className="w-12 h-12 rounded-xl bg-purple-100
                  flex items-center justify-center text-xl"
                >
                  📖
                </div>

                <div className="flex-1">

                  <p className="font-semibold text-gray-800">
                    English
                  </p>

                  <p className="text-sm text-gray-500">
                    Internal Assessment
                  </p>

                </div>

                <div className="text-right">

                  <p className="font-semibold text-gray-800">
                    20 Sep
                  </p>

                  <p className="text-sm text-gray-500">
                    10:00 AM
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>


        {/* ================= ASSIGNMENTS ================= */}
        <div className="mt-8 bg-white rounded-2xl shadow-md p-6">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-xl font-bold text-gray-800">
              Recent Assignments
            </h2>

            <button
              className="text-blue-600 font-medium
              hover:underline"
            >
              View All
            </button>

          </div>


          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="text-left py-3 px-4 text-gray-500">
                    Subject
                  </th>

                  <th className="text-left py-3 px-4 text-gray-500">
                    Assignment
                  </th>

                  <th className="text-left py-3 px-4 text-gray-500">
                    Due Date
                  </th>

                  <th className="text-left py-3 px-4 text-gray-500">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                <tr className="border-b">

                  <td className="py-4 px-4 font-medium">
                    Mathematics
                  </td>

                  <td className="py-4 px-4">
                    Algebra Problems
                  </td>

                  <td className="py-4 px-4">
                    08 Sep 2026
                  </td>

                  <td className="py-4 px-4">

                    <span
                      className="px-3 py-1 rounded-full
                      bg-yellow-100 text-yellow-700
                      text-sm font-medium"
                    >
                      Pending
                    </span>

                  </td>

                </tr>


                <tr className="border-b">

                  <td className="py-4 px-4 font-medium">
                    Computer Science
                  </td>

                  <td className="py-4 px-4">
                    React Project
                  </td>

                  <td className="py-4 px-4">
                    12 Sep 2026
                  </td>

                  <td className="py-4 px-4">

                    <span
                      className="px-3 py-1 rounded-full
                      bg-green-100 text-green-700
                      text-sm font-medium"
                    >
                      Submitted
                    </span>

                  </td>

                </tr>


                <tr>

                  <td className="py-4 px-4 font-medium">
                    English
                  </td>

                  <td className="py-4 px-4">
                    Communication Skills
                  </td>

                  <td className="py-4 px-4">
                    18 Sep 2026
                  </td>

                  <td className="py-4 px-4">

                    <span
                      className="px-3 py-1 rounded-full
                      bg-red-100 text-red-700
                      text-sm font-medium"
                    >
                      Not Started
                    </span>

                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>


        {/* ================= PROFILE ================= */}
        <div className="mt-8 bg-white rounded-2xl shadow-md p-6">

          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Student Profile
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

            <div>

              <p className="text-sm text-gray-500 mb-1">
                Name
              </p>

              <p className="font-semibold text-gray-800">
                Student Member
              </p>

            </div>


            <div>

              <p className="text-sm text-gray-500 mb-1">
                Role
              </p>

              <p className="font-semibold text-gray-800">
                Student
              </p>

            </div>


            <div>

              <p className="text-sm text-gray-500 mb-1">
                Department
              </p>

              <p className="font-semibold text-gray-800">
                Computer Science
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
            © 2026 Student Portal. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
};

export default Student;