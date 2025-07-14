import React from 'react';
import { motion } from 'framer-motion';
import { FaUserShield, FaUsers, FaChartPie } from 'react-icons/fa';

const AdminDashboardWelcome = ({ admin }) => {
  return (
    <motion.section
      className="flex flex-col items-center justify-center min-h-[80vh] text-center bg-gradient-to-r from-indigo-100 to-blue-100 rounded-3xl p-8 shadow-xl mt-8 ml-5 mr-5"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Big animated icon */}
      <motion.div
        animate={{ rotate: [0, 8, -8, 8, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      >
        <FaUserShield className="text-indigo-600 text-7xl mb-4" />
      </motion.div>

      {/* Welcome text */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-2 text-gray-800">
        Welcome Admin{admin?.name ? `, ${admin.name}!` : '!'}
      </h1>
      <p className="text-gray-600 mb-6 text-lg max-w-xl">
        Keep everything organized & secure 🛡️ Manage users, analyze data, and grow the platform responsibly!
      </p>

      {/* Info / Motivation cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 max-w-4xl w-full">
        <motion.div
          whileHover={{ scale: 1.05, rotate: -2 }}
          className="p-6 bg-white rounded-2xl shadow border border-gray-100"
        >
          <FaUsers className="text-blue-500 text-4xl mx-auto mb-2" />
          <h4 className="font-semibold text-lg">Manage Users</h4>
          <p className="text-sm text-gray-500">Control roles, permissions & accounts</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05, rotate: 2 }}
          className="p-6 bg-white rounded-2xl shadow border border-gray-100"
        >
          <FaChartPie className="text-green-500 text-4xl mx-auto mb-2" />
          <h4 className="font-semibold text-lg">View Analytics</h4>
          <p className="text-sm text-gray-500">Track platform growth and activity</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05, rotate: -2 }}
          className="p-6 bg-white rounded-2xl shadow border border-gray-100"
        >
          <FaUserShield className="text-indigo-500 text-4xl mx-auto mb-2" />
          <h4 className="font-semibold text-lg">Keep Secure</h4>
          <p className="text-sm text-gray-500">Maintain platform safety & data integrity</p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default AdminDashboardWelcome;
