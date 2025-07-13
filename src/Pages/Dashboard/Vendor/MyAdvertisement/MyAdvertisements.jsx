import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosSecure from '../../../../hooks/axiosSecure';
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';
import useAuth from '../../../../hooks/useAuth';


const MyAdvertisements = () => {
  const { user } = useAuth();
  const [editingAd, setEditingAd] = useState(null);

  // Fetch my ads
  const { data: ads = [], refetch } = useQuery({
    queryKey: ['myAds', user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/advertisements/vendor/${user?.email}`);
      return res.data;
    }
  });

  // Update handler
  const handleUpdate = async (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value;
    const description = form.description.value;
    const image = form.image.value;

    try {
      await axiosSecure.patch(`/advertisements/${editingAd._id}`, { title, description, image });
      toast.success('Advertisement updated successfully');
      setEditingAd(null);
      refetch();
    } catch (error) {
      console.error(error);
      toast.error('Failed to update ad');
    }
  };

  // Delete handler
  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: "This will delete the advertisement!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!'
    });
    if (confirm.isConfirmed) {
      try {
        await axiosSecure.delete(`/advertisements/${id}`);
        toast.success('Advertisement deleted');
        refetch();
      } catch (error) {
        console.error(error);
        toast.error('Failed to delete ad');
      }
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">My Advertisements</h2>
      <ToastContainer></ToastContainer>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Description</th>
              <th>Rejection Feedback</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {ads.map((ad, idx) => (
              <tr key={ad._id}>
                <td>{idx + 1}</td>
                <td>{ad.title}</td>
                <td>{ad.description}</td>
                <td>

                {ad.rejectionFeedback ? (
                  <span className="text-red-500 bg-gray-200 rounded p-1">{ad.rejectionFeedback}</span>
                ) : (
                  <span className="text-gray-400">-</span>
                )}
              </td>

                <td>
                  <span className={`badge 
                    ${ad.status === 'approved' ? 'badge-success' :
                      ad.status === 'pending' ? 'badge-warning' : 'badge-error'}`}>
                    {ad.status}
                  </span>
                </td>
                <td className="flex gap-2">
                  <button
                    className="btn btn-xs btn-info"
                    onClick={() => setEditingAd(ad)}
                  >Update</button>
                  <button
                    className="btn btn-xs btn-error"
                    onClick={() => handleDelete(ad._id)}
                  >Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Update Modal */}
      {editingAd && (
  <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
    <div className="bg-white rounded p-6 w-80 shadow-xl relative">
      <button
        onClick={() => setEditingAd(null)}
        className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
      >✕</button>
      <h3 className="text-lg font-semibold mb-4">Update Advertisement</h3>
      <form onSubmit={handleUpdate} className="flex flex-col gap-3">
        <input
          name="title"
          defaultValue={editingAd.title}
          placeholder="Title"
          className="input input-bordered"
          required
        />
        <textarea
          name="description"
          defaultValue={editingAd.description}
          placeholder="Description"
          className="textarea textarea-bordered"
          required
        />
        <input
          name="image"
          defaultValue={editingAd.image || ''}
          placeholder="Image URL"
          className="input input-bordered"
        />
        <button type="submit" className="btn btn-primary btn-sm">Update</button>

      </form>
    </div>
  </div>
)}

    </div>
  );
};

export default MyAdvertisements;
