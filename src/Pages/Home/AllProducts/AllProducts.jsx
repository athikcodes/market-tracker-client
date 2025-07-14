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
  queryKey: ['products', sort, startDate, endDate],
  queryFn: async () => {
    const res = await axiosSecure.get('/products', {
      params: { sort, startDate, endDate }
    });
    return res.data;
  },
});


  const handleViewDetails = (id) => {
    if (user) {
      navigate(`/product/${id}`);
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto mt-3">
      <h2 className="text-2xl md:text-3xl font-extrabold text-center text-emerald-700 mb-9">
        🌾 All Fresh Products at Your Fingertips
      </h2>

      <div className="flex flex-wrap gap-4 mb-8 justify-center mt-6">
        <select
          className="select select-bordered"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Default</option>
          <option value="price_asc">Price low to high</option>
          <option value="price_desc">Price high to low</option>
        </select>

        <input
  type="date"
  className="input input-bordered"
  value={startDate}
  onChange={e => setStartDate(e.target.value)}
/>

<input
  type="date"
  className="input input-bordered"
  value={endDate}
  onChange={e => setEndDate(e.target.value)}
/>

      </div>

      {isLoading ? (
        <p className="text-center">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
          {products.map((product) => (
            <motion.div
              key={product._id}
              whileHover={{ scale: 1.03 }}
              className="card bg-base-100 shadow-xl rounded-xl"
            >
              <figure>
                <img
                  src={product.image}
                  alt={product.items?.[0]?.name}
                  className="h-48 w-full object-cover rounded-t-xl"
                />
              </figure>
              <div className="p-4 space-y-2">
                <p className="font-bold text-lg">{product.market_name}</p>
                <p className="text-gray-500">
                  Product: {product.items?.[0]?.name || 'Unnamed'}
                </p>
                <p className="text-gray-500">Vendor: {product.vendor_name}</p>
                <p className="text-green-600 font-semibold">
                  ৳ {product.items.reduce((sum, item) => sum + item.price, 0)}
                </p>
                <p className="text-xs text-gray-400">
                  Date: {product.date}
                </p>
                <button
                  onClick={() => handleViewDetails(product._id)}
                  className="btn btn-sm btn-primary mt-2 w-full"
                >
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
