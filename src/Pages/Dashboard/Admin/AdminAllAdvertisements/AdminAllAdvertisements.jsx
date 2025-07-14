import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import axiosSecure from '../../../../hooks/axiosSecure';
import { toast } from 'react-toastify';

const AdminAllAdvertisements = () => {
    const [selectedAdId, setSelectedAdId] = useState(null);
    const [feedback, setFeedback] = useState('');

  const { data: ads = [], refetch, isLoading } = useQuery({
    queryKey: ['allAdvertisements'],
    queryFn: async () => {
      const res = await axiosSecure.get('/advertisements');
      return res.data;
    }
  });

  
  const handleDenyWithFeedback = async () => {
    try {
      await axiosSecure.patch(`/advertisements/status/${selectedAdId}`, {
        status: 'denied',
        rejectionFeedback: feedback
      });
      Swal.fire('Denied with feedback!', '', 'success');
      setFeedback('');
      setSelectedAdId(null);
      refetch();
    } catch {
      Swal.fire('Failed!', 'Could not deny', 'error');
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await axiosSecure.patch(`/advertisements/status/${id}`, { status });
      toast.success(`Advertisement ${status}`);
      refetch();
    } catch (error) {
      console.error(error);
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosSecure.delete(`/advertisements/${id}`);
          toast.success('Advertisement deleted');
          refetch();
        } catch (error) {
          console.error(error);
          toast.error('Failed to delete ad');
        }
      }
    });
  };

  if (isLoading) return <span className="loading loading-dots loading-lg"></span>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">All Advertisements</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>#</th>
              <th>Ad Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Vendor Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {ads.map((ad, idx) => (
              <tr key={ad._id}>
                <td>{idx + 1}</td>
                <td>{ad.title}</td>
                <td>{ad.description?.slice(0, 40)}...</td>
                <td>
                  <span className={`badge 
                    ${ad.status === 'approved' ? 'badge-success' : 
                      ad.status === 'pending' ? 'badge-warning' : 'badge-error'}`}>
                    {ad.status}
                  </span>
                </td>
                <td>{ad.vendor_email}</td>
                <td className="flex gap-2 flex-wrap">
                  <button
                    className="btn btn-xs btn-success"
                    disabled={ad.status === 'approved'}
                    onClick={() => handleStatusChange(ad._id, 'approved')}
                  >
                    Approve
                  </button>
                  <button
                    className="btn btn-xs btn-warning"
                    disabled={ad.status === 'denied'}
                    onClick={() => setSelectedAdId(ad._id)}
                    >
                    Deny
                    </button>

                  <button
                    className="btn btn-xs btn-error"
                    onClick={() => handleDelete(ad._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedAdId && (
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
              <button className="btn btn-sm" onClick={() => setSelectedAdId(null)}>Cancel</button>
              <button className="btn btn-sm btn-error" onClick={handleDenyWithFeedback}>Submit</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminAllAdvertisements;
