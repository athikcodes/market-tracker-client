// src/components/Banner.jsx
import { motion } from "framer-motion";
import { Link } from "react-router";


const Banner = () => {
  return (
    <div
      className="relative h-[50vh] md:h-[55vh] flex items-center justify-center bg-cover bg-center max-w-11/12 m-auto mt-8 rounded"
      style={{
        backgroundImage:
          "url('https://i.ibb.co/zhW7WHGX/Mother-Raw-Retail-6-950x-719d4791-ac6e-4bff-99e3-b20c97363733-950x.webp')",}}>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-r  via-black/60 to-transparent"></div>

      {/* Text Content */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-white text-left max-w-3xl px-6"
      >
        <h1 className="text-3xl md:text-5xl font-bold leading-snug">
          বাজার যাচাই করে কিনুন, প্রতিদিনের দামে আত্মবিশ্বাস!
        </h1>
        <p className="mt-4 text-base md:text-xl font-medium text-gray-200">
          প্রতিদিনের আপডেটেড কাঁচা বাজারের দামে চোখ রাখুন — নিজের বাজেটকে করুন স্মার্ট আর সাশ্রয়ী।
        </p>

        <Link to="/all-Products">
          <button className="mt-6 px-6 py-3 bg-green-600 hover:bg-green-700 transition-all rounded-xl text-white font-semibold shadow-xl">
            🔍 আজকের বাজারদর দেখুন
          </button>
        </Link>
      </motion.div>
    </div>
  );
};

export default Banner;
