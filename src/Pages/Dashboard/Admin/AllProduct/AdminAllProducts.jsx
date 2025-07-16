import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import axiosSecure from '../../../../hooks/axiosSecure';
import { toast, ToastContainer } from 'react-toastify';

const AdminAllProducts = () => {

  const [selectedProductId, setSelectedProductId] = useState(null);
  const [feedback, setFeedback] = useState('');

  const { data: products = [], refetch, isLoading } = useQuery({
    queryKey: ["allVendorProducts"],
    queryFn: async () => {
      const res = await axiosSecure.get('/admin/products');
      return res.data;
    }
  });

  const handleDenyWithFeedback = async () => {
    try {
      await axiosSecure.patch(`/admin/products/deny/${selectedProductId}`, {
        rejectionFeedback: feedback
      });
      Swal.fire("Denied with feedback!", "", "success");
      setFeedback('');
      setSelectedProductId(null);
      refetch();
    } catch (error) {
      console.error(error);
      Swal.fire("Failed!", "Could not deny", "error");
    }
  };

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

    const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosSecure.delete(`/products/${id}`);
          toast.success( "Product has been deleted.");
          refetch();
        } catch (error) {
          console.error(error);
          toast.error("Failed delete!");
        }
      }
    });
  };


  if (isLoading) return <p className="text-center">Loading...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">All Vendor Products</h2>
      <ToastContainer></ToastContainer>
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
                  <span className={`badge w-20 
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

                  <button className="btn btn-xs btn-error"
                    disabled={product.status === "denied"}
                    onClick={() => setSelectedProductId(product._id)}>
                    Deny
                  </button>

                  {/* Edit button */}

                        <Link
                        to={`/dashboard/updateProduct/${product._id}`}
                        className="btn btn-xs btn-info"
                        >
                        Update
                        </Link>
                        <button 
                          className="btn btn-xs btn-error"
                          onClick={() => handleDelete(product._id)}
                        >
                          Delete
                        </button>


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

      {selectedProductId && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-4 rounded shadow w-80">
            <h3 className="font-semibold mb-2">Rejection Feedback</h3>
            <textarea
              value={feedback}
              onChange={e => setFeedback(e.target.value)}
              className="textarea textarea-bordered w-full mb-3"
              placeholder="Write feedback here..."
            ></textarea>
            <div className="flex justify-end gap-2">
              <button className="btn btn-sm" onClick={() => setSelectedProductId(null)}>Cancel</button>
              <button className="btn btn-sm btn-error" onClick={handleDenyWithFeedback}>Submit</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminAllProducts;
