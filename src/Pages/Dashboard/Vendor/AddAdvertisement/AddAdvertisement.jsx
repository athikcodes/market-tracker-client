import React from 'react';
import { useForm } from 'react-hook-form';


import Swal from 'sweetalert2';
import axiosSecure from '../../../../hooks/axiosSecure';
import useAuth from '../../../../hooks/useAuth';
import { toast, ToastContainer } from 'react-toastify';

const AddAdvertisement = () => {
  const { user } = useAuth();
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async data => {
    try {
      const adData = {
        title: data.title,
        description: data.description,
        image: data.image,
        link: data.link,
        vendor_email: user.email,
        vendor_name: user.displayName,
        date: new Date().toISOString(),
        status: 'pending'
      };
      await axiosSecure.post('/advertisements', adData);
      toast.success('Success Advertisement added and pending approval.');
      reset();
    } catch (error) {
      console.error(error);
      toast.error('Failed to add advertisement.');
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-semibold mb-4">Add Advertisement</h2>
      <ToastContainer></ToastContainer>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        <div>
          <label className="label">Title</label>
          <input
            {...register('title', { required: true })}
            className="input input-bordered w-full"
            placeholder="Advertisement title"
          />
        </div>

        <div>
          <label className="label">Description</label>
          <textarea
            {...register('description', { required: true })}
            className="textarea textarea-bordered w-full"
            placeholder="Write something..."
          ></textarea>
        </div>

        <div>
          <label className="label">Image URL</label>
          <input
            {...register('image', { required: true })}
            className="input input-bordered w-full"
            placeholder="https://..."
          />
        </div>

        <div>
          <label className="label">Link</label>
          <input
            {...register('link')}
            className="input input-bordered w-full"
            placeholder="Optional product or external link"
          />
        </div>

        <button type="submit" className="btn btn-primary w-full">Add Advertisement</button>
      </form>
    </div>
  );
};

export default AddAdvertisement;
