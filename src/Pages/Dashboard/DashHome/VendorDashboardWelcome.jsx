import React from 'react';
import { motion } from 'framer-motion';
import { FaStore, FaBoxOpen, FaChartBar } from 'react-icons/fa';

const VendorDashboardWelcome = ({ vendor }) => {
  return (
    <motion.section 
      className="flex flex-col items-center justify-center min-h-[80vh] text-center bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl p-8 shadow-xl mt-9 ml-5 mr-5"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Big animated icon */}
      <motion.div 
        animate={{ rotate: [0, 10, -10, 10, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      >
        <FaStore className="text-purple-600 text-7xl mb-4" />
      </motion.div>

      {/* Welcome text */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-2 text-gray-800">
        Welcome Vendor{vendor?.name ? `, ${vendor.name}!` : '!'}
      </h1>
      <p className="text-gray-600 mb-6 text-lg max-w-xl">
        Ready to grow your business? 🚀 Manage your products, track your sales and connect with customers!
      </p>

      {/* Motivation / info cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 max-w-4xl w-full">
        <motion.div 
          whileHover={{ scale: 1.05, rotate: -2 }}
          className="p-6 bg-white rounded-2xl shadow border border-gray-100"
        >
          <FaBoxOpen className="text-pink-500 text-4xl mx-auto mb-2" />
          <h4 className="font-semibold text-lg">Manage Products</h4>
          <p className="text-sm text-gray-500">Add, update or remove your items easily</p>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.05, rotate: 2 }}
          className="p-6 bg-white rounded-2xl shadow border border-gray-100"
        >
          <FaChartBar className="text-green-500 text-4xl mx-auto mb-2" />
          <h4 className="font-semibold text-lg">Track Sales</h4>
          <p className="text-sm text-gray-500">See your sales performance at a glance</p>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.05, rotate: -2 }}
          className="p-6 bg-white rounded-2xl shadow border border-gray-100"
        >
          <FaStore className="text-purple-500 text-4xl mx-auto mb-2" />
          <h4 className="font-semibold text-lg">Build Your Brand</h4>
          <p className="text-sm text-gray-500">Connect & grow your loyal customer base</p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default VendorDashboardWelcome;
