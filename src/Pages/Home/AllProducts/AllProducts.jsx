import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';
import axiosSecure from '../../../hooks/axiosSecure';
import { motion } from 'framer-motion';

const AllProducts = () => {
  const [sort, setSort] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products', sort, startDate || null, endDate || null],
    queryFn: async () => {
      const params = {};
      if (sort) params.sort = sort;
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;

      const res = await axiosSecure.get('/products', { params });
      return res.data;
    },
    refetchOnWindowFocus: false
  });

  const handleViewDetails = (id) => {
    if (user) navigate(`/product/${id}`);
    else navigate('/login');
  };

  return (
    <div className="py-4 max-w-11/12 mx-auto mt-5">
      <h2 className="text-2xl md:text-3xl font-extrabold text-center text-emerald-700 mb-11">
        🌾 All Fresh Products at Your Fingertips
      </h2>

      <div className="flex flex-wrap gap-4 mb-8 justify-center mt-7 ">
        <select
          className="select select-bordered"
          value={sort}
          onChange={(e) => setSort(e.target.value)}>
          <option value="">Default</option>
          <option value="price_asc">Price low to high</option>
          <option value="price_desc">Price high to low</option>
        </select>

        <input
          type="date"
          className="input input-bordered"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}/>
        <input
          type="date"
          className="input input-bordered"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />

        <button
          className="btn btn-sm"
          onClick={() => {
            setSort('');
            setStartDate('');
            setEndDate('');
          }}>
          Reset Filter
        </button>
      </div>

      {isLoading ? (

      <div className="flex justify-center items-center h-screen ">
      <div className="w-13 h-13 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
 
      ) : products.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-3">
  {products.map((product) => (
    <motion.div
      key={product._id}
      whileHover={{ scale: 1.02 }}
      className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition duration-300 flex flex-col"
    >
      <figure>
        <img
          src={product.image}
          alt={product.items?.[0]?.name}
          className="h-48 w-full object-cover rounded-t-2xl"
        />
      </figure>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-lg text-emerald-700 mb-1">
          {product.market_name}
        </h3>

        <p className="text-gray-600 text-sm mb-1">
          🌿 Product: {product.items?.[0]?.name || 'Unnamed'}
        </p>

        <p className="text-gray-500 text-sm mb-1">
          🧑 Vendor: {product.vendor_name}
        </p>

        <p className="text-emerald-600 font-bold text-base mb-2">
          ৳ {product.items?.[0]?.price || 0}
        </p>

        <p className="text-xs text-gray-400 mt-auto">
          📅 Date: {product.date}
        </p>

        <button
          onClick={() => handleViewDetails(product._id)}
          className="btn btn-sm bg-emerald-600 hover:bg-emerald-700 text-white rounded-md mt-3 w-full">
          View Details
        </button>

      </div>
    </motion.div>
  ))}
</div>

      )}
    </div>
  );
};

export default AllProducts;
