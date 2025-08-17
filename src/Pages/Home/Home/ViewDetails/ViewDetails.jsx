import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import axios from 'axios';
import useAuth from '../../../../hooks/useAuth';

const ViewDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate()

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [priceData, setPriceData] = useState([]);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(0);

  // Fetch product and review data
  useEffect(() => {
    fetch(`https://the-market-tracker-server.vercel.app/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setPriceData(data.prices || []);
      });

    fetch(`https://the-market-tracker-server.vercel.app/reviews/${id}`)
      .then(res => res.json())
      .then(data => setReviews(data));
  }, [id]);

  const handleAddToWatchlist = () => {
    const watchData = {
      user_email: user?.email,
      product_id: id,
      market_name: product.market_name,
      product_name: product.items[0]?.name || "N/A",
      date: product.date,
      image: product.image,
    };
    console.log("Sending to Watchlist:", watchData);

    axios.post('https://the-market-tracker-server.vercel.app/watchlist', watchData)
      .then(() => toast.success("Added to Watchlist!"))
      .catch(() => toast.error("Failed to add to watchlist."));
  };

  const handleBuyNow = () => {
  navigate(`/dashboard/payment/${id}`);
};


  const handleReviewSubmit = (e) => {
    e.preventDefault();
    const newReview = {
      product_id: id,
      user_email: user.email,
      comment: comment,
      rating: rating,
      date: new Date().toISOString()
    };

    fetch("https://the-market-tracker-server.vercel.app/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newReview)
    })
      .then(res => res.json())
      .then(data => {
        if (data.insertedId) {
          setReviews(prev => [...prev, newReview]);
          setComment('');
          setRating(0);
          toast.success("Review submitted!");
        }
      });
  };

  if (!product) return <div className="text-center py-20">Loading...</div>;

  const { image, market_name, date, items, vendor_name, vendor_email, description, role } = product;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 mt-12">
      <ToastContainer></ToastContainer>
      <img src={image} alt={market_name} className="w-full h-[300px] object-cover rounded-xl" />
      <div>
        <h1 className="text-3xl font-bold">{market_name}</h1>
        <p className="text-gray-500 mb-2">📅 {date}</p>
        <p className="mb-4">{description}</p>
      </div>

      {/* Item Prices */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-3">🛒 Items</h2>
        <ul className="space-y-2">
          {items.map((item, i) => (
            <li key={i} className="flex justify-between">
              <span>{item.name}</span>
              <span>৳{item.price}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Vendor Info */}
      <div className="bg-gray-50 p-4 shadow rounded ">
        <h3 className="text-lg font-semibold">👨‍🌾 Vendor Info</h3>
        <p>Name: {vendor_name}</p>
        <p>Email: {vendor_email}</p>
      </div>


      {/* Action Buttons */}
      <div className="flex gap-4 flex-wrap">
        {user?.role !== 'admin' && user?.role !== 'vendor' && (
          <button onClick={handleAddToWatchlist} className="btn btn-outline btn-success">
            ⭐ Add to Watchlist
          </button>
        )}
        <button onClick={handleBuyNow} className="btn btn-primary">🛒 Buy Now</button>
      </div>


      {/* Review Section */}
      <div className="space-y-5 mt-6 ">
        <h3 className="text-xl font-semibold">💬 Reviews</h3>
        <form onSubmit={handleReviewSubmit} className="space-y-2">
          <textarea
            className="textarea textarea-bordered w-full"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Your thoughts on the market prices..."
            required
          ></textarea>
          
          <div className="flex items-center gap-2">
            <span className="font-bold">Rating:</span>
            {[1, 2, 3, 4, 5].map(num => (
              <button
                type="button"
                key={num}
                className={`text-2xl ${num <= rating ? 'text-yellow-500' : 'text-gray-400'}`}
                onClick={() => setRating(num)}
              >★</button>
            ))}
          </div>
          <button type="submit" className="btn btn-secondary">Submit Review</button>
        </form>

        {/* Show all Reviews */}
        {reviews.map((r, idx) => (
          <div key={idx} className="shadow-xl p-3 rounded w-80">
            <div className="flex justify-between">
              <p className="font-semibold">{r.user_email}</p>
              <span className="text-yellow-500">{"★".repeat(r.rating)}</span>
            </div>
            <p>{r.comment}</p>
            <p className="text-sm text-gray-400">{new Date(r.date).toLocaleString()}</p>
          </div>
        ))}
      </div>

      {/* Price Trend Chart */}
      <div className="bg-white p-4 rounded-xl shadow mt-8">
        <h3 className="text-xl font-semibold mb-4">📊 Price Comparison</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={priceData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
            <Line type="monotone" dataKey="price" stroke="#16a34a" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ViewDetails;
