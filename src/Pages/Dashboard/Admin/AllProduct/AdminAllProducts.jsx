import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import axiosSecure from '../../../../hooks/axiosSecure';

const AdminAllProducts = () => {
  const { data: products = [], refetch, isLoading } = useQuery({
    queryKey: ["allVendorProducts"],
    queryFn: async () => {
      const res = await axiosSecure.get('/admin/products');
      return res.data;
    }
  });

  const handleApprove = async (id) => {
    try {
      await axiosSecure.patch(`/admin/products/approve/${id}`);
      Swal.fire("Approved!", "", "success");
      refetch();
    } catch (error) {
      console.error(error);
      Swal.fire("Failed!", "Could not approve", "error");
    }
  };

  const handleDeny = async (id) => {
    try {
      await axiosSecure.patch(`/admin/products/deny/${id}`);
      Swal.fire("Denied!", "", "success");
      refetch();
    } catch (error) {
      console.error(error);
      Swal.fire("Failed!", "Could not deny", "error");
    }
  };

  if (isLoading) return <p className="text-center">Loading...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">All Vendor Products</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>#</th>
              <th>Market Name</th>
              <th>Product Name</th>
              <th>Date</th>
              <th>Status</th>
              <th>Vendor Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, idx) => (
              <tr key={product._id}>
                <td>{idx + 1}</td>
                <td>{product.market_name}</td>
                <td>{product.items?.[0]?.name || 'N/A'}</td>
                <td>{product.date?.slice(0, 10)}</td>
                <td>
                  <span className={`badge 
                    ${product.status === "approved" ? "badge-success" :
                      product.status === "pending" ? "badge-warning" : "badge-error"}`}>
                    {product.status}
                  </span>
                </td>
                <td>{product.vendor_email}</td>
                <td className="flex flex-wrap gap-2">
                  <button
                    className="btn btn-xs btn-success"
                    disabled={product.status === "approved"}
                    onClick={() => handleApprove(product._id)}
                  >
                    Approve
                  </button>
                  <button
                    className="btn btn-xs btn-warning"
                    disabled={product.status === "denied"}
                    onClick={() => handleDeny(product._id)}
                  >
                    Deny
                  </button>
                  {/* Edit button */}

                  {(product.status === 'pending' || product.status === 'denied') && (
                        <Link
                        to={`/dashboard/updateProduct/${product._id}`}
                        className="btn btn-xs btn-info"
                        >
                        Edit
                        </Link>
                    )}

                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center text-gray-500 py-4">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminAllProducts;
