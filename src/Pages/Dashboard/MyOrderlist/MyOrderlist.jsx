import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

import { Link } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';

const MyOrderList = () => {
  const { user } = useAuth();

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders', user?.email],
    queryFn: async () => {
      const res = await axios.get(`https://the-market-tracker-server.vercel.app/orders/${user?.email}`);
      return res.data;
    },
  });

  if (isLoading) {
    return <p className="text-center mt-10 text-lg">Loading your orders...</p>;
  }

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">📦 My Order List</h2>

      {orders.length === 0 ? (
        <p className="text-gray-500">You have no orders yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full text-sm">
            <thead className="bg-base-200">
              <tr>
                <th>#</th>
                <th>Market Name</th>
                <th>Products</th>
                <th>Transaction ID</th>
                <th>Amount (৳)</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order, index) => (
                <tr key={order._id}>
                  <td>{index + 1}</td>
                  <td>{order.market_name}</td>

                  {/* ✅ Show product names */}
                  <td>{order.product_name || "N/A"}</td>


                  <td>{order.transactionId}</td>
                  <td>{order.amount}</td>
                  <td>{new Date(order.date).toLocaleDateString()}</td>

                  {/* ✅ Status with color badge */}
                  <td>
                    <span className={`badge ${order.status === 'paid' ? 'badge-success' : 'badge-error'}`}>
                      {order.status}
                    </span>
                  </td>

                  {/* ✅ View Details button */}
                  <td>
                    <Link to={`/product/${order.product_id}`}>
                      <button className="btn btn-sm btn-info">View Details</button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyOrderList;
