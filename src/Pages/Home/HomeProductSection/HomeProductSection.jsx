import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router';

const HomeProductSection = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('https://the-market-tracker-server.vercel.app/products/home')
      .then(res => setProducts(res.data))
      .catch(err => console.error('Error fetching home products:', err));
  }, []);

  return (
    <div className="max-w-9/12 mx-auto  py-12 ">
      
     <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-center leading-snug">
  🥦 <span className="text-emerald-600">Find the Best Deals on Fresh Products</span><br />
    <span className="text-gray-600 text-lg md:text-xl font-semibold">Smart Choices for a Savvy Shopper!</span>
  </h2>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

        {products.map(product => (
          <div key={product._id} className="bg-white shadow-lg rounded-xl p-4 hover:shadow-2xl transition flex flex-col justify-between">

            <img src={product.image} alt={product.market_name} className="h-48 w-full object-cover rounded" />
            <h3 className="text-xl font-semibold ">{product.market_name}</h3>
            <p className="text-gray-500 text-sm mb-2 mt-2">Date: {new Date(product.date).toLocaleDateString()}</p>

            <ul className="text-sm  list-inside space-y-1">
              {product.items.slice(0, 3).map((item, index) => (
                <li key={index}>{item.name} — ৳ {item.price}/kg</li>
              ))}
            </ul>

            <Link to={`/product/${product._id}`}>
            <button className="btn btn-sm btn-primary mt-3 w-35 justify-center ">View Details</button>
            </Link>

          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeProductSection;
