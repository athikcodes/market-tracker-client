import React, { useState } from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import Marquee from "react-fast-marquee";
const ExtraSections = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // Scroll detect
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  const statsPages = [
    [
      { id: 1, title: 'Registered Vendors', value: 1220 },
      { id: 2, title: 'Active Users', value: 5400 },
      { id: 3, title: 'Markets Covered', value: 87 },
    ],
    [
      { id: 4, title: 'Monthly New Vendors', value: 300 },
      { id: 5, title: 'Avg Daily Visitors', value: 2500 },
      { id: 6, title: 'Avg Daily Orders', value: 1800 },
    ],
  ];

  const totalPages = statsPages.length;

  return (
    <div className="space-y-20 mb-5 mt-7 ">

      {/* Section 1: Marketplace Insights */}
      <section className="text-center space-y-8 ">
        <h2 className="text-3xl lg:text-4xl font-extrabold">📊 Marketplace Insights</h2>

        <div ref={ref} className="flex flex-wrap justify-center gap-8">
          {statsPages[currentPage - 1].map(stat => (
            <motion.div
              key={stat.id}
              whileHover={{ scale: 1.1, rotate: 1 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-br from-green-100 via-white to-green-50 p-8 rounded-3xl shadow-xl hover:shadow-2xl w-56 lg:w-64 text-center cursor-pointer transition-all"
            >
              <div className="text-4xl lg:text-5xl font-extrabold text-emerald-700">
                {inView && <CountUp end={stat.value} duration={2} separator="," />}
              </div>
              <p className="text-gray-600 mt-2 text-base lg:text-lg">{stat.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-2">
          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx + 1)}
              className={`btn btn-sm lg:btn-md ${currentPage === idx + 1 ? 'btn-success' : 'btn-outline'} transition-all`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </section>

      {/* Section 2: Why Choose Kachabazar */}
      <section className="text-center space-y-10">
  <h2 className="text-3xl lg:text-4xl font-extrabold">🌟 Why Choose Kachabazar?</h2>

  <Marquee pauseOnHover speed={50} gradient={false}>
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white shadow-lg rounded-3xl p-8 border-t-4 border-emerald-500 mx-4 w-72"
    >
      <h3 className="text-xl font-bold mb-2">Trusted Vendors</h3>
      <p className="text-gray-600">All products come from verified local vendors ensuring quality & freshness.</p>
    </motion.div>

    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white shadow-lg rounded-3xl p-8 border-t-4 border-emerald-500 mx-4 w-72"
    >
      <h3 className="text-xl font-bold mb-2">Real-Time Price Tracking</h3>
      <p className="text-gray-600">Track daily market price changes and make smart buying decisions.</p>
    </motion.div>

    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white shadow-lg rounded-3xl p-8 border-t-4 border-emerald-500 mx-4 w-72"
    >
      <h3 className="text-xl font-bold mb-2">Secure Payments</h3>
      <p className="text-gray-600">Pay safely online using trusted payment gateways with full transparency.</p>
    </motion.div>

    {/* Optionally add more cards to make marquee look fuller */}
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white shadow-lg rounded-3xl p-8 border-t-4 border-emerald-500 mx-4 w-72"
    >
      <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
      <p className="text-gray-600">Get fresh products delivered quickly right to your doorstep.</p>
    </motion.div>
    </Marquee>
    </section>
    </div>
  );
};

export default ExtraSections;
