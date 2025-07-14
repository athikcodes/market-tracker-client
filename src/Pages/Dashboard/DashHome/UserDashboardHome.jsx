import React from 'react';
import { motion } from 'framer-motion';
import { FaSmileBeam, FaCrown, FaChartLine } from 'react-icons/fa';

const UserDashboardWelcome = ({ user }) => {
  return (
    <motion.section 
      className="flex flex-col items-center justify-center min-h-[90vh] text-center bg-gradient-to-br from-green-100 to-blue-100 rounded-3xl p-8 shadow-lg mt-8 ml-5 mr-5"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Big animated icon */}
      <motion.div 
        animate={{ rotate: [0, 10, -10, 10, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      >
        <FaSmileBeam className="text-primary text-7xl mb-4" />
      </motion.div>

      {/* Welcome text */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-2 text-gray-800">
        Welcome{user?.name ? `, ${user.name}!` : '!'}
      </h1>
      <p className="text-gray-600 mb-6 text-lg max-w-xl">
        Great to see you back! 🌿 Keep exploring, tracking prices, and making smarter choices every day.
      </p>

      {/* Motivation cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 max-w-4xl w-full">
        <motion.div 
          whileHover={{ scale: 1.05, rotate: -2 }}
          className="p-6 bg-white rounded-2xl shadow border border-gray-100"
        >
          <FaCrown className="text-yellow-500 text-4xl mx-auto mb-2" />
          <h4 className="font-semibold text-lg">Your Achievements</h4>
          <p className="text-sm text-gray-500">Track your badges & progress</p>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.05, rotate: 2 }}
          className="p-6 bg-white rounded-2xl shadow border border-gray-100"
        >
          <FaChartLine className="text-green-500 text-4xl mx-auto mb-2" />
          <h4 className="font-semibold text-lg">Market Insights</h4>
          <p className="text-sm text-gray-500">Stay updated with price trends</p>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.05, rotate: -2 }}
          className="p-6 bg-white rounded-2xl shadow border border-gray-100"
        >
          <FaSmileBeam className="text-pink-500 text-4xl mx-auto mb-2" />
          <h4 className="font-semibold text-lg">Community</h4>
          <p className="text-sm text-gray-500">Share reviews & connect with others</p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default UserDashboardWelcome;
