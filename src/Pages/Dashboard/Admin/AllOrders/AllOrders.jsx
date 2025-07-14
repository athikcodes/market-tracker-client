import React from 'react';
import axiosSecure from '../../../../hooks/axiosSecure';
import { useQuery } from '@tanstack/react-query';

const AllOrders = () => {
    const { data: orders = [], isLoading, refetch } = useQuery({
    queryKey: ['allOrders'],
    queryFn: async () => {
      const res = await axiosSecure.get('/admin/orders');
      return res.data;
    }
  });

  if (isLoading) return <span className="loading loading-dots loading-lg"></span>;

    return (
        <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">All User Orders</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>#</th>
              <th>User Email</th>
              <th>Product Name</th>
              <th>Status</th>
              <th>Ordered Date</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, idx) => (
              <tr key={order._id}>
                <td>{idx + 1}</td>
                <td>{order.user_email}</td>
                <td>{order.product_name || 'N/A'}</td>
                <td>
                  <span className={`badge 
                    ${order.status === 'paid' ? 'badge-success' : 'badge-warning'}`}>
                    {order.status}
                  </span>
                </td>
                <td>{order.date?.slice(0, 10) || 'N/A'}</td>
                <td>${order.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    );
};

export default AllOrders;