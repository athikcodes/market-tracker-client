import React from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Link } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';

const ManageWatchlist = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Fetch watchlist data
  const { data: watchlist = [], isLoading, refetch } = useQuery({
    queryKey: ['watchlist', user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      const res = await axios.get(`https://the-market-tracker-server.vercel.app/watchlist/${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  // Delete watchlist item
  
  const handleDelete = (id) => {
  Swal.fire({
    title: 'Are you sure?',
    text: "Do you really want to remove this item from watchlist?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6', // blue
    cancelButtonColor: '#d33',    // red
    confirmButtonText: 'Yes, delete it!',
    cancelButtonText: 'Cancel'
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        // Make DELETE request
        await axios.delete(`https://the-market-tracker-server.vercel.app/watchlist/${id}`);

        toast.success("owww deleted successfully");
        refetch(); 
      
      } catch (error) {
        console.error(error);
        toast.error("Failed to delete item");
      }
    }
  });
};


  if (isLoading) return <p className="text-center mt-10">Loading your watchlist...</p>;

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 ">⭐ Manage Watchlist</h2>
    <ToastContainer></ToastContainer>
      

      {watchlist.length === 0 ? (
        <p className="text-gray-500">Your watchlist is empty.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full text-sm">
            <thead className="bg-base-200">
              <tr>
                <th>#</th>
                <th>Market Name</th>
                <th>Product Name</th>
                <th>Date Added</th>
                <th>Action</th>
                <th>Action More</th>
              </tr>
            </thead>
            <tbody>
              {watchlist.map((item, idx) => (
                <tr key={item._id}>
                  <td>{idx + 1}</td>
                  <td>{item.market_name || "N/A"}</td>
                  <td>{item.product_name || "N/A"}</td>
                  <td>{new Date(item.date).toLocaleDateString()}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="btn btn-sm btn-error"
                    >
                      Remove
                    </button>
                  </td>
                  <td> <Link to='/all-Products'>
                  <button className='btn bg-blue-300 '>Add More</button>
                  </Link> </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageWatchlist;
