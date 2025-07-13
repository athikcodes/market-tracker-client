import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import { toast, ToastContainer } from 'react-toastify';
import axiosSecure from '../../../../hooks/axiosSecure';
import { FaSearch } from 'react-icons/fa';

const AllUsers = () => {
  const queryClient = useQueryClient();

  const [searchTerm, setSearchTerm] = useState('');

  const { data: users = [], isLoading } = useQuery({
    queryKey: ['allUsers', searchTerm],
    queryFn: async () => {
      if (!searchTerm) {
        // search term না থাকলে সব user দেখাও
        const res = await axiosSecure.get('/users');
        return res.data;
      }
      const res = await axiosSecure.get(`/users/search?query=${searchTerm}`);
      return res.data;
    }
  });

  // Mutation: toggle admin
  const toggleAdmin = useMutation({
    mutationFn: async (id) => {
      return await axiosSecure.patch(`/users/admin/${id}`);
    },
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries(['allUsers']);
    },
    onError: () => toast.error('Failed to change admin role')
  });

  // Mutation: toggle vendor
  const toggleVendor = useMutation({
    mutationFn: async (id) => {
      return await axiosSecure.patch(`/users/vendor/${id}`);
    },
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries(['allUsers']);
    },
    onError: () => toast.error('Failed to change vendor role')
  });

  if (isLoading) return <p className="text-center mt-10">Loading users...</p>;

  return (
    <div className="p-4">
        <ToastContainer></ToastContainer>
      <h2 className="text-2xl font-bold mb-4">👥 All Users</h2>

        <div className="mb-4">
        <div className="flex justify-center mb-6">
          <input
            type="text"
            placeholder="Search by name or email"
            className="input input-bordered w-90"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="btn btn-primary ml-2">
            <FaSearch />
          </button>
        </div>
      </div>
      
      {
      isLoading ? (
        <p>Loading users...</p>
      ) : (

      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead className="bg-base-200">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Current Role</th>
              <th>Make / Remove Admin</th>
              <th>Make / Remove Vendor</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr key={user._id}>
                <td>{idx + 1}</td>
                <td>{user.name || 'N/A'}</td>
                <td>{user.email}</td>
                <td>
                  <span className={`badge  w-20 text-white ${
                    user.role === 'admin' ? 'badge-success' :
                    user.role === 'vendor' ? 'badge-warning' : 'badge-info'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td>
                  <button
                    onClick={() => toggleAdmin.mutate(user._id)}
                    className={`btn btn-xs w-26 ${user.role === 'admin' ? 'btn-error' : 'btn-success'}`}>
                    {user.role === 'admin' ? 'Remove Admin' : 'Make Admin'}
                  </button>
                </td>
                <td>
                  <button
                    onClick={() => toggleVendor.mutate(user._id)}
                    className={`btn btn-xs w-26 ${user.role === 'vendor' ? 'btn-error' : 'btn-warning'}`}>
                    {user.role === 'vendor' ? 'Remove Vendor' : 'Make Vendor'}
                  </button>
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

export default AllUsers;
