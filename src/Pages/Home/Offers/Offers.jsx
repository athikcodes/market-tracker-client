import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const Offers = () => {
  const { data: offers = [], isLoading } = useQuery({
    queryKey: ['offers'],
    queryFn: async () => {
      const res = await axios.get('https://the-market-tracker-server.vercel.app/offers');
      return res.data;
    }
  });

  if (isLoading) return (
    <div className="flex justify-center items-center h-screen">
      <span className="loading loading-spinner text-green-500 loading-lg"></span>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-4 text-center mt-5"> Offers Offers</h2>
      <h2 className="text-3xl font-bold mb-6 text-center"> Special Market Offers</h2>
      {offers.length === 0 ? (
        <p className="text-center text-gray-500">No current offers.</p>
      ) : (
        <div className="space-y-4">
          {offers.map(offer => (
            <div key={offer._id} className="p-4 bg-green-50 rounded shadow">
              <h3 className="text-xl font-semibold mb-4">{offer.title}</h3>
              <p>{offer.details}</p>
              <p className="text-sm text-gray-500 mt-3">Posted: {new Date(offer.date).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Offers;
