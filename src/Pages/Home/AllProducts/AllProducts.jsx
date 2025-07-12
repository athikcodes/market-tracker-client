import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Link } from 'react-router-dom';
import axiosSecure from '../../../hooks/axiosSecure';

const AllProducts = () => {
  const [sort, setSort] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products', sort, startDate, endDate],
    queryFn: async () => {
      const res = await axiosSecure.get('/products', {
        params: { sort, startDate, endDate }
      });
      return res.data;
    },
  });

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">🛒 All Products</h2>

      <div className="flex flex-wrap gap-4 mb-13 justify-center mt-6">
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
          onChange={(e) => setStartDate(e.target.value)}
        />
        
      </div>

      {isLoading ? (
        <p className="text-center">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
          {products.map((product) => (
            <div className="card bg-base-100 shadow-xl rounded-xl">
  <figure>
    <img src={product.image} alt={product.items?.[0]?.name} className="h-48 w-full object-cover rounded-t-xl" />
  </figure>
  <div className="p-4 space-y-2">
    <p className="font-bold text-lg"><strong>{product.market_name}</strong></p>
    <h2 className=" text-gray-500">Product: {product.items?.[0]?.name || 'Unnamed Product'}</h2>
    <p className="text-gray-500">Vendor: {product.vendor_name}</p>
    <p className="text-green-600 font-semibold">
      ৳ {product.items.reduce((sum, item) => sum + item.price, 0)}
    </p>
    <p className="text-xs text-gray-400">Date: {new Date(product.date).toLocaleDateString()}</p>
    <Link to={`/product/${product._id}`}>
      <button className="btn btn-sm btn-primary mt-2 w-full">View Details</button>
    </Link>
  </div>
</div>

          ))}
        </div>
      )}
    </div>
  );
};

export default AllProducts;
