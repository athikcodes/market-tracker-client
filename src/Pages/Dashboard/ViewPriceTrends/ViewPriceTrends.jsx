import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import axiosSecure from '../../../hooks/axiosSecure';

const ViewPriceTrends = () => {
  const { data: trackedItems = [], isLoading } = useQuery({
    queryKey: ['trackedProducts'],
    queryFn: async () => {
      const res = await axiosSecure.get('/tracked-products');
      return res.data;
    },
  });

  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (trackedItems.length > 0 && !selectedItem) {
      setSelectedItem(trackedItems[0]);
    }
  }, [trackedItems, selectedItem]);

  if (isLoading) return <p className="text-center mt-10 text-lg">Loading tracked products...</p>;

  // trend calc
  let trend = null;
  if (selectedItem?.prices?.length >= 2) {
    const first = selectedItem.prices[0].price;
    const last = selectedItem.prices[selectedItem.prices.length - 1].price;
    trend = (((last - first) / first) * 100).toFixed(1);
  }

  return (
    <div className="grid grid-cols-4 gap-5 p-6">
      
      {/* Sidebar */}
      <aside className="col-span-1 bg-gradient-to-b from-green-50 to-white rounded-xl p-4 shadow-md">
        <h3 className="text-xl font-semibold mb-4 text-green-700">📦 Tracked Items</h3>
        <div className="space-y-2">
          {trackedItems.map((item) => (
            <button
              key={item._id}
              onClick={() => setSelectedItem(item)}
              className={`flex items-center w-full text-left px-3 py-2 rounded-lg transition
                ${selectedItem?._id === item._id
                  ? 'bg-green-200 text-green-900 font-semibold'
                  : 'hover:bg-green-100 text-gray-700'}`}
            >
              ✨ {item.items[0]?.name || 'Unnamed'}
            </button>
          ))}
        </div>
      </aside>

      {/* Main chart */}
      <main className="col-span-3 bg-white rounded-xl p-6 shadow-md">
        {selectedItem && (
          <>
            <div className="mb-4">
              <h2 className="text-2xl font-bold mb-1 flex items-center gap-2">
                🍃 {selectedItem.items[0]?.name || 'Unnamed'}
              </h2>
              <p className="text-gray-600">Market: {selectedItem.market_name}</p>
              <p className="text-gray-600 mb-2">Vendor: {selectedItem.vendor_name}</p>
            </div>

            {/* Modern Area Chart */}
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={selectedItem.prices}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#34d399" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="price" stroke="#34d399" fillOpacity={1} fill="url(#colorPrice)" />
              </AreaChart>
            </ResponsiveContainer>

            {/* Trend info */}
            <p className="mt-4 text-sm">
              Trend:{" "}
              <span className={trend > 0 ? "text-green-600" : "text-red-500"}>
                {trend > 0 ? "+" : ""}{trend}% over last 7 days
              </span>
            </p>
          </>
        )}
      </main>
    </div>
  );
};

export default ViewPriceTrends;
