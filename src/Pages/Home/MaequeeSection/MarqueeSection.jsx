import React from "react";
import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";

const MarqueeSection = () => {
  return (
    <div className="w-full bg-gray-100 py-16 overflow-hidden">
      <section className="flex justify-center items-center">
        <Marquee pauseOnHover speed={50} gradient={false}>
          {/* Card 1 */}
          <motion.div
            whileHover={{ y: -8 }}
            className="bg-white shadow-lg rounded-3xl p-6 border-t-4 border-emerald-500 mx-4 w-72 h-50 flex flex-col justify-between"
          >
            <h3 className="text-xl font-bold mb-2">Trusted Vendors</h3>
            <p className="text-gray-600 text-sm">
              All products come from verified local vendors ensuring quality & freshness.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            whileHover={{ y: -8 }}
            className="bg-white shadow-lg rounded-3xl p-6 border-t-4 border-emerald-500 mx-4 w-72 h-50 flex flex-col justify-between"
          >
            <h3 className="text-xl font-bold mb-2">Real-Time Price Tracking</h3>
            <p className="text-gray-600 text-sm">
              Track daily market price changes and make smart buying decisions.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            whileHover={{ y: -8 }}
            className="bg-white shadow-lg rounded-3xl p-6 border-t-4 border-emerald-500 mx-4 w-72 h-50 flex flex-col justify-between"
          >
            <h3 className="text-xl font-bold mb-2">Secure Payments</h3>
            <p className="text-gray-600 text-sm">
              Pay safely online using trusted payment gateways with full transparency.
            </p>
          </motion.div>

          {/* Card 4 */}
          <motion.div
            whileHover={{ y: -8 }}
            className="bg-white shadow-lg rounded-3xl p-6 border-t-4 border-emerald-500 mx-4 w-72 h-50 flex flex-col justify-between"
          >
            <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
            <p className="text-gray-600 text-sm">
              Get fresh products delivered quickly right to your doorstep.
            </p>
          </motion.div>
        </Marquee>
      </section>
    </div>
  );
};

export default MarqueeSection;
