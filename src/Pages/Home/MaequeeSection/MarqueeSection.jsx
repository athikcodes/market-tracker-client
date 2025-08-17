import React from 'react';
import { motion } from 'framer-motion';
import Marquee from "react-fast-marquee";

const MarqueeSection = () => {
  return (
    <div className='pb-10 bg-gray-100 pt-10'>
      <section className="text-center space-y-10">
        <Marquee pauseOnHover speed={50} gradient={false}>
          <motion.div
            whileHover={{ y: -8 }}
            className="bg-white shadow-lg rounded-3xl p-8 border-t-4 border-emerald-500 mx-4 w-72 h-[50] flex flex-col justify-between "
          >
            <h3 className="text-xl font-bold mb-2">Trusted Vendors</h3>
            <p className="text-gray-600">All products come from verified local vendors ensuring quality & freshness.</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="bg-white shadow-lg rounded-3xl p-8 border-t-4 border-emerald-500 mx-4 w-72 h-[50] flex flex-col justify-between mb-5 "
          >
            <h3 className="text-xl font-bold mb-2">Real-Time Price Tracking</h3>
            <p className="text-gray-600">Track daily market price changes and make smart buying decisions.</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="bg-white shadow-lg rounded-3xl p-8 border-t-4 border-emerald-500 mx-4 w-72 h-[50] flex flex-col justify-between"
          >
            <h3 className="text-xl font-bold mb-2">Secure Payments</h3>
            <p className="text-gray-600">Pay safely online using trusted payment gateways with full transparency.</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="bg-white shadow-lg rounded-3xl p-8 border-t-4 border-emerald-500 mx-4 w-72 h-[50] flex flex-col justify-between"
          >
            <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Get fresh products delivered quickly right to your doorstep.</p>
          </motion.div>
        </Marquee>
      </section>
    </div>
  );
};

export default MarqueeSection;
