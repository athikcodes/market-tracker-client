import { ShoppingBasket, Store, CalendarDays } from "lucide-react";

const markets = [
  {
    id: 1,
    name: "Dhaka Karwan Bazar",
    vendor: "Rahim Traders",
    product: "Fresh Vegetables",
    price: "৳ 120 / kg",
    trend: "Rising",
    image: "https://i.ibb.co.com/rGZc4G51/premium-photo-1686156705746-8a7010800174.jpg"
  },
  {
    id: 2,
    name: "Chattogram New Market",
    vendor: "Hasina Store",
    product: "Rice (Miniket)",
    price: "৳ 65 / kg",
    trend: "Stable",
    image: "https://i.ibb.co.com/hxLtBqJ7/photo-1704972269889-f0fdd7f0e7c3.jpg"
  },
  {
    id: 3,
    name: "Rajshahi City Market",
    vendor: "Jamal Brothers",
    product: "Fish (Hilsa)",
    price: "৳ 280 / kg",
    trend: "Falling",
    image: "https://i.ibb.co.com/BHtW6jSg/istockphoto-2162360704-612x612.webp"
  },
  {
    id: 4,
    name: "Sylhet Ambarkhana",
    vendor: "Mizan Store",
    product: "Potato",
    price: "৳ 40 / kg",
    trend: "Stable",
    image: "https://i.ibb.co.com/N6R48CCb/photo-1683543124235-400a2b31cc73.jpg"
  },
];

const MarketOverview = () => {
  // আজকের date dynamically generate হবে
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD format

  return (
    <section className="py-16 bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-10/11 mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-green-700 dark:text-green-400 mb-12">
          Live Market Overview
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {markets.map((market) => (
            <div
              key={market.id}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition flex flex-col"
            >
              {/* Image */}
              <img
                src={market.image}
                alt={market.product}
                className="h-45 w-full object-cover rounded-t-2xl"
              />

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-2">
                  <Store className="text-green-600" size={24} />
                  <h3 className="text-lg font-semibold">{market.name}</h3>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  <ShoppingBasket className="inline-block text-green-500 mr-2" size={18} />
                  <span className="font-medium">{market.product}</span>
                </p>

                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  Vendor: <span className="font-medium">{market.vendor}</span>
                </p>

                

                {/* Live Date */}
                <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-auto">
                  <CalendarDays size={14} /> Updated: {today}
                </p>
                <p className="text-lg font-bold text-green-700 dark:text-green-400 mb-2 mt-2">
                  {market.price}
                </p>

                {/* Trend Tag */}
                <div className="mt-3">
                  <span
                    className={`px-3 py-1 text-xs rounded-full ${
                      market.trend === "Rising"
                        ? "bg-red-100 text-red-600"
                        : market.trend === "Falling"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {market.trend}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketOverview;
