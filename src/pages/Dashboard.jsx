import React from "react";
import { FaLeaf, FaTrophy, FaChartLine } from "react-icons/fa";
import Navbar from "./Navbar.jsx";

function Dashboard() {
  return (
    <>
      <Navbar />

      {/* Page Container */}
      <div className="bg-gradient-to-b from-green-50 to-gray-100 min-h-screen px-4 py-10 font-sans">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">
            <h2 className="text-3xl font-bold text-green-700 mb-2">
              Welcome back, <span className="text-gray-800">Kuruba</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Small actions today make a big impact tomorrow 🌍
            </p>
          </div>

          {/* Stats Section */}
          <h1 className="text-3xl font-extrabold text-green-700 mb-8">
            🌍 Dashboard Overview
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4 hover:shadow-lg transition duration-200">
              <div className="p-4 bg-green-100 text-green-700 rounded-full">
                <FaLeaf size={28} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Eco Points</p>
                <h2 className="text-2xl font-semibold">1,250</h2>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4 hover:shadow-lg transition duration-200">
              <div className="p-4 bg-yellow-100 text-yellow-600 rounded-full">
                <FaTrophy size={28} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Rank</p>
                <h2 className="text-2xl font-semibold">#5</h2>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4 hover:shadow-lg transition duration-200">
              <div className="p-4 bg-blue-100 text-blue-600 rounded-full">
                <FaChartLine size={28} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Progress</p>
                <h2 className="text-2xl font-semibold">76%</h2>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold text-green-700 mb-4">
              Recent Activity
            </h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center gap-2">
                ✅ <span>You recycled 5 items today</span>
              </li>
              <li className="flex items-center gap-2">
                ✅ <span>Reduced car usage by 10km</span>
              </li>
              <li className="flex items-center gap-2">
                ⚡ <span>Saved 2.5 kWh electricity</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
