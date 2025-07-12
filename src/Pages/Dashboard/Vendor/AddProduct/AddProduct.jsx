import React, { useState } from 'react';
import axios from 'axios';

import 'react-datepicker/dist/react-datepicker.css';

import { toast, ToastContainer } from 'react-toastify';
import useAuth from '../../../../hooks/useAuth';
import DatePicker from 'react-datepicker';
import axiosSecure from '../../../../hooks/axiosSecure';

const AddProduct = () => {
  const { user } = useAuth();
  const [date, setDate] = useState(new Date());
  const [marketName, setMarketName] = useState('');
  const [marketDesc, setMarketDesc] = useState('');
  const [itemName, setItemName] = useState('');
  const [itemPrice, setItemPrice] = useState('');
  const [image, setImage] = useState('');
  const [itemDesc, setItemDesc] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // price history array with today's date
    const priceHistory = [
      {
        date: date.toISOString().split('T')[0],
        price: parseFloat(itemPrice),
      },
    ];

    const product = {
      vendor_email: user?.email,
      vendor_name: user?.displayName || '',
      market_name: marketName,
      date: date.toISOString().split('T')[0],
      market_description: marketDesc,
      status: 'pending',
      image,
      items: [
        {
          name: itemName,
          price: parseFloat(itemPrice),
          description: itemDesc,
        },
      ],
      prices: priceHistory,
    };

    try {
      await axiosSecure.post('/products/vendor', product);
      toast.success(' Product added successfully (pending approval)');
      // reset
      setMarketName('');
      setMarketDesc('');
      setItemName('');
      setItemPrice('');
      setImage('');
      setItemDesc('');
    } catch (err) {
      console.error(err);
      toast.error('❌ Failed to add product');
    }
  };

  return (
    <div className="  bg-white  rounded mt-8">
      <h2 className="text-2xl font-bold mb-4 text-center">📝 Add New Product</h2>
      <ToastContainer></ToastContainer>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl mx-auto p-5 shadow ">

        <div>
          <label className="font-semibold">Vendor Email:</label>
          <input type="email" value={user?.email} readOnly className="input input-bordered w-full" />
        </div>

        <div>
          <label className="font-semibold">Vendor Name:</label>
          <input type="text" value={user?.displayName || ''} readOnly className="input input-bordered w-full" />
        </div>

        <div>
          <label className="font-semibold">Market Name:</label>
          <input type="text" value={marketName} onChange={(e) => setMarketName(e.target.value)} required className="input input-bordered w-full" />
        </div>

        <div>
          <label className="font-semibold">Market Description:</label>
          <textarea value={marketDesc} onChange={(e) => setMarketDesc(e.target.value)} required className="textarea textarea-bordered w-full" />
        </div>

        <div>
          <label className="font-semibold">Date:</label>
          <DatePicker selected={date} onChange={(date) => setDate(date)} className="input input-bordered w-full" />
        </div>

        <div>
          <label className="font-semibold">Item Name:</label>
          <input type="text" value={itemName} onChange={(e) => setItemName(e.target.value)} required className="input input-bordered w-full" />
        </div>

        <div>
          <label className="font-semibold">Item Price (৳):</label>
          <input type="number" value={itemPrice} onChange={(e) => setItemPrice(e.target.value)} required className="input input-bordered w-full" />
        </div>

        <div>
          <label className="font-semibold">Item Description (optional):</label>
          <textarea value={itemDesc} onChange={(e) => setItemDesc(e.target.value)} className="textarea textarea-bordered w-full" />
        </div>

        <div>
          <label className="font-semibold">Product Image URL:</label>
          <input type="text" value={image} onChange={(e) => setImage(e.target.value)} required className="input input-bordered w-full" />
        </div>

        <button type="submit" className="btn btn-primary w-full">Submit Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
