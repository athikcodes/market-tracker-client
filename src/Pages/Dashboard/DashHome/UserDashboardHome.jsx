import React from "react";
import { motion } from "framer-motion";
import { FaUserCircle, FaCrown, FaChartLine, FaSmileBeam } from "react-icons/fa";
import useAuth from "../../../hooks/useAuth";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const UserDashboardWelcome = () => {
  const { user } = useAuth();

  // Column chart data: Raw market prices per kg
  const columnData = [
    { market: "Dhaka", price: 35 },
    { market: "Chittagong", price: 32 },
    { market: "Khulna", price: 30 },
    { market: "Rajshahi", price: 28 },
    { market: "Sylhet", price: 34 },
  ];

  // Pie chart data: Market distribution %
  const pieData = [
    { name: "Dhaka", value: 40 },
    { name: "Chittagong", value: 25 },
    { name: "Khulna", value: 20 },
    { name: "Rajshahi", value: 10 },
    { name: "Sylhet", value: 5 },
  ];

  const COLORS = ["#22c55e", "#3b82f6", "#f43f5e", "#facc15", "#a855f7"];

  return (
    <motion.section
      className="flex flex-col items-center justify-start min-h-[90vh] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl p-10 shadow-2xl mx-5"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Profile Image */}
      <div className="flex flex-col items-center mb-6">
        {user?.photoURL ? (
          <img
            src={user.photoURL}
            alt="user"
            className="w-28 h-28 rounded-full border-4 border-green-400 shadow-lg object-cover"
          />
        ) : (
          <FaUserCircle className="text-gray-400 text-8xl" />
        )}
      </div>

      {/* Welcome Text */}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-1 text-center">
        Welcome, {user?.displayName || "User"}!
      </h1>
      <p className="text-gray-300 text-md mb-8">{user?.email}</p>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mb-10">
        <motion.div
          whileHover={{ scale: 1.05, rotate: -2 }}
          className="p-6 bg-gray-800 rounded-2xl shadow-xl border border-gray-700 text-center"
        >
          <FaCrown className="text-yellow-400 text-4xl mx-auto mb-2" />
          <h4 className="font-semibold text-lg text-white">Achievements</h4>
          <p className="text-gray-300 text-sm">Badges & Progress</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05, rotate: 2 }}
          className="p-6 bg-gray-800 rounded-2xl shadow-xl border border-gray-700 text-center"
        >
          <FaChartLine className="text-green-400 text-4xl mx-auto mb-2" />
          <h4 className="font-semibold text-lg text-white">Market Insights</h4>
          <p className="text-gray-300 text-sm">Price trends & analytics</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05, rotate: -2 }}
          className="p-6 bg-gray-800 rounded-2xl shadow-xl border border-gray-700 text-center"
        >
          <FaSmileBeam className="text-pink-400 text-4xl mx-auto mb-2" />
          <h4 className="font-semibold text-lg text-white">Community</h4>
          <p className="text-gray-300 text-sm">Reviews & Connections</p>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        {/* Column Chart */}
        <div className="bg-gray-800 rounded-2xl shadow-xl p-6">
          <h2 className="text-lg font-semibold text-gray-100 mb-4 text-left">
            Raw Market Prices (per kg) 🥔
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={columnData}
              margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="market" stroke="#bbb" />
              <YAxis stroke="#bbb" />
              <Tooltip />
              <Bar dataKey="price" fill="#22c55e" barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-gray-800 rounded-2xl shadow-xl p-6">
          <h2 className="text-lg font-semibold text-gray-100 mb-4 text-left">
            Market Distribution 🥬
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.section>
  );
};

export default UserDashboardWelcome;
