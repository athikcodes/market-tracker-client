import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import Swal from 'sweetalert2';
import { toast, ToastContainer } from 'react-toastify';
import useAuth from '../../../../hooks/useAuth';
import { Link } from 'react-router';
import axiosSecure from '../../../../hooks/axiosSecure';


const MyProducts = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // ✅ Fetch vendor products
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['vendorProducts', user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/products/vendor/${user?.email}`);
      return res.data;
    },
  });

  // ✅ Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return await axiosSecure.delete(`/products/${id}`);
    },
    onSuccess: () => {
      toast.success(' Product deleted successfully!');
      queryClient.invalidateQueries(['vendorProducts', user?.email]);
    },
    onError: () => {
      toast.error('❌ Failed to delete product.');
    }
  });

  // ✅ Handle delete click
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    });

    if (result.isConfirmed) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <p className="text-center mt-10">Loading your products...</p>;

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">🛠️ My Products</h2>
        <ToastContainer></ToastContainer>
      {products.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full text-sm">
            <thead className="bg-base-200">
              <tr>
                <th>#</th>
                <th>Item</th>
                <th>Price</th>
                <th>Market</th>
                <th>Date</th>
                <th>Rejection Feedback</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product, index) => (
                <tr key={product._id}>
                  <td>{index + 1}</td>
                  <td>{product.items?.[0]?.name || "N/A"}</td>
                  <td>৳{product.items?.[0]?.price || "N/A"}</td>
                  <td>{product.market_name}</td>
                  <td>{new Date(product.date).toLocaleDateString()}</td>

                  <td>
                    {product.rejectionFeedback ? (
                      <span className="text-red-400 font-bold bg-gray-200 p-1 rounded">{product.rejectionFeedback}</span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>

                  <td>
                    <span className={`badge ${product.status === 'approved' ? 'badge-success' : product.status === 'pending' ? 'badge-warning' : 'badge-error'}`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="flex gap-2">
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="btn btn-error btn-xs"
                    >
                      Delete
                    </button>
                    {/* Update page এ navigate করা */}
                    <Link to={`/dashboard/updateProduct/${product._id}`} className="btn btn-info btn-xs">
                      Update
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

export default MyProducts;
