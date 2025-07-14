import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast, ToastContainer } from 'react-toastify';
import axiosSecure from '../../../../hooks/axiosSecure';
import { FaSearch } from 'react-icons/fa';

const superAdminEmail = 'admin@gmail.com'; // 🛡️ fixed super admin

const AllUsers = () => {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');

  // 🔍 Fetch users
  const { data: users = [], isLoading } = useQuery({
    queryKey: ['allUsers', searchTerm],
    queryFn: async () => {
      const res = searchTerm
        ? await axiosSecure.get(`/users/search?query=${searchTerm}`)
        : await axiosSecure.get('/users');
      return res.data;
    }
  });

  // 🛠️ Toggle admin mutation
  const toggleAdmin = useMutation({
    mutationFn: async (id) => await axiosSecure.patch(`/users/admin/${id}`),
    onSuccess: (res) => {
      toast.success(res.data.message);
      queryClient.invalidateQueries(['allUsers']);
    },
    onError: () => toast.error('Failed to change admin role')
  });

  // 🛠️ Toggle vendor mutation
  const toggleVendor = useMutation({
    mutationFn: async (id) => await axiosSecure.patch(`/users/vendor/${id}`),
    onSuccess: (res) => {
      toast.success(res.data.message);
      queryClient.invalidateQueries(['allUsers']);
    },
    onError: () => toast.error('Failed to change vendor role')
  });

  return (
    <div className="p-4">
      <ToastContainer />
      <h2 className="text-2xl font-bold mb-4">👥 All Users</h2>

      {/* Search box */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search by name or email"
          className="input input-bordered w-80"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn btn-primary ml-2">
          <FaSearch />
        </button>
      </div>

      {isLoading ? (
        <p className="text-center">Loading users...</p>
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
                    <span
                      className={`badge w-20 text-white ${
                        user.role === 'admin'
                          ? 'badge-success'
                          : user.role === 'vendor'
                          ? 'badge-warning'
                          : 'badge-info'
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => toggleAdmin.mutate(user._id)}
                      disabled={user.email === superAdminEmail}
                      className={`btn btn-xs w-28 ${
                        user.role === 'admin' ? 'btn-error' : 'btn-success'
                      }`}
                    >
                      {user.role === 'admin' ? 'Remove Admin' : 'Make Admin'}
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => toggleVendor.mutate(user._id)}
                      disabled={user.email === superAdminEmail}
                      className={`btn btn-xs w-28 ${
                        user.role === 'vendor' ? 'btn-error' : 'btn-warning'
                      }`}
                    >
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
