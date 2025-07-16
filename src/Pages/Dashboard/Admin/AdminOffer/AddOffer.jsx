import React, { useState } from 'react';

import Swal from 'sweetalert2';
import axiosSecure from '../../../../hooks/axiosSecure';

const AddOffer = () => {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosSecure.post('/offers', { title, details });
      Swal.fire('Success!', 'Offer added successfully.', 'success');
      setTitle('');
      setDetails('');
    } catch (error) {
      console.error(error);
      Swal.fire('Error', 'Failed to add offer.', 'error');
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Add Special Offer</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Offer Title</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} required className="input input-bordered w-full"/>
        </div>
        <div>
          <label className="block mb-1">Offer Details</label>
          <textarea value={details} onChange={e => setDetails(e.target.value)} required className="textarea textarea-bordered w-full"></textarea>
        </div>
        <button type="submit" className="btn btn-primary w-full">Add Offer</button>
      </form>
    </div>
  );
};

export default AddOffer;
