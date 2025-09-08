import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FaWalking, FaHeartbeat, FaPlay, FaPause } from "react-icons/fa";
import { FiActivity } from "react-icons/fi";
import Navbar from "./Navbar.jsx";

function Operations() {
  const data = [
    { day: "Mon", steps: 4500, heartRate: 72, time: "10:00 AM" },
    { day: "Tue", steps: 6700, heartRate: 78 },
    { day: "Wed", steps: 8200, heartRate: 75 },
    { day: "Thu", steps: 5600, heartRate: 70 },
    { day: "Fri", steps: 9100, heartRate: 80 },
    { day: "Sat", steps: 12000, heartRate: 82 },
    { day: "Sun", steps: 7500, heartRate: 74 },
  ];

  const [tracking, setracking] = useState(false);
  const Livedata = [
    { day: "Mon", steps: 4500, heartRate: 72 },
    { day: "Tue", steps: 6700, heartRate: 78 },
  ];

  return (
    <>
      <Navbar />
      <div className="bg-gradient-to-b from-blue-50 to-gray-100 min-h-screen px-4 py-10 font-sans">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <h1 className="text-3xl font-extrabold text-blue-700 flex items-center gap-2">
              <FiActivity className="text-blue-600" size={30} />
              Operations & Health Stats
            </h1>
            <button
              className="mt-4 md:mt-0 flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg shadow-md hover:bg-blue-700 transition"
              onClick={() => {
                setracking((prev) => !prev);
                // Scroll to 0px from the top
                if (!tracking) {
                  return window.scrollTo({
                    top: 110, // vertical position
                    left: 220, // horizontal position
                    behavior: "smooth", // smooth animation
                  });
                } else {
                  window.scrollTo({
                    top: 0, // vertical position
                    left: 0, // horizontal position
                    behavior: "smooth", // smooth animation
                  });
                }
              }}
            >
              {tracking ? <FaPause /> : <FaPlay />}
              {tracking ? "Stop Tracking" : "Start Tracking"}
            </button>
          </div>
          {tracking && (
            <div className="mb-8 p-4 bg-green-100 border border-green-300 text-green-800 rounded-lg">
              <p>Tracking started! Monitoring your health stats...</p>
            </div>
          )}

          {/* Weekly Steps Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <FaWalking className="text-green-600" />
                Weekly Steps
              </h2>
              {tracking && (
                <span className="flex items-center gap-2 bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-medium animate-pulse">
                  <FaPlay className="text-green-500" />
                  Live Chart Enabled
                </span>
              )}
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={tracking ? Livedata : data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="steps"
                  stroke="#16a34a"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FaHeartbeat className="text-red-600" />
              Average Heart Rate
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="heartRate"
                  stroke="#dc2626"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
}

export default Operations;
