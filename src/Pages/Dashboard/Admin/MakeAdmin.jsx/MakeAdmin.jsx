import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import React from 'react';
import { toast, ToastContainer } from 'react-toastify';
import axiosSecure from '../../../../hooks/axiosSecure';
import Swal from 'sweetalert2';

const MakeAdmin = () => {

    const queryClient = useQueryClient();

  // fetch users
  const { data: users = [], isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const res = await axiosSecure.get('/users');
      return res.data;
    },
  });

  // toggle admin mutation
  const toggleAdminMutation = useMutation({
    mutationFn: async (id) => {
      return await axiosSecure.patch(`/users/admin/${id}`);
    },
    onSuccess: (data) => {
      toast.success(data.data.message);
      queryClient.invalidateQueries(['users']);
      queryClient.invalidateQueries(['userRole']);

    },
    onError: () => {
      toast.error('Failed to update role');
    }
  });

  if (isLoading) return <p className="text-center mt-10">Loading users...</p>;

    return (
        <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">👥 All Users</h2>
      <ToastContainer />
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead className="bg-base-200">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr key={user._id}>
                <td>{idx + 1}</td>
                <td>{user.name || 'N/A'}</td>
                <td>{user.email}</td>
                <td>
                  <span className={`badge w-23 ${user.role === 'admin' ? 'badge-success' : 'badge-ghost'}`}>
                    {user.role}
                  </span>
                </td>
                <td>
                  <button
                disabled={user.email === 'admin@gmail.com'} // optional: frontend disable
                className={`btn btn-xs w-26 ${user.role === 'admin' ? 'btn-error' : 'btn-primary'}`}
                onClick={() => {
                  Swal.fire({
                    title: `Are you sure?`,
                    text: `You want to ${user.role === 'admin' ? 'remove admin' : 'make admin'}?`,
                    icon: 'question',
                    showCancelButton: true,
                    confirmButtonText: 'Yes',
                  }).then((result) => {
                    if (result.isConfirmed) toggleAdminMutation.mutate(user._id);
                  });
                }}
              >
                {user.role === 'admin' ? 'Remove Admin' : 'Make Admin'}
              </button>

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    );
};

export default MakeAdmin;