import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import axiosSecure from '../../../../hooks/axiosSecure';

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch product data by id
  useEffect(() => {
    axios.get(`https://the-market-tracker-server.vercel.app/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        toast.error('❌ Failed to load product');
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedProduct = {
      market_name: e.target.market_name.value,
      date: e.target.date.value,
      description: e.target.description.value,
      image: e.target.image.value,
      items: [
        {
          name: e.target.item_name.value,
          price: parseFloat(e.target.price.value),
        }
      ]
      // status untouched; admin later approves/rejects
    };

    try {
      await axiosSecure.put(`/products/${id}`, updatedProduct);
      toast.success(' Product updated successfully!');
      // navigate('/dashboard/myProducts'); // back to list
    } catch (error) {
      console.error(error);
      toast.error('❌ Failed to update product');
    }
  };

  if (loading) return <p className="text-center mt-10">Loading product...</p>;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-4">✏️ Update Product</h2>
        <ToastContainer></ToastContainer>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Market Name</label>
          <input type="text" name="market_name" defaultValue={product.market_name} className="input input-bordered w-full" required />
        </div>

        <div>
          <label className="block mb-1">Date</label>
          <input type="date" name="date" defaultValue={product.date?.split('T')[0]} className="input input-bordered w-full" required />
        </div>

        <div>
          <label className="block mb-1">Market Description</label>
          <textarea name="description" defaultValue={product.description} className="textarea textarea-bordered w-full"></textarea>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1">Item Name</label>
            <input type="text" name="item_name" defaultValue={product.items?.[0]?.name} className="input input-bordered w-full" required />
          </div>
          <div>
            <label className="block mb-1">Price (৳)</label>
            <input type="number" name="price" defaultValue={product.items?.[0]?.price} className="input input-bordered w-full" required />
          </div>
        </div>

        <div>
          <label className="block mb-1">Product Image URL</label>
          <input type="text" name="image" defaultValue={product.image} className="input input-bordered w-full" required />
        </div>

        <button type="submit" className="btn btn-primary w-full">Update Product</button>
      </form>
    </div>
  );
};

export default UpdateProduct;
