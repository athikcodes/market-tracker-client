import { TrendingUp, Zap, Leaf, Star, Coffee } from "lucide-react";

const trendingMarkets = [
  {
    id: 1,
    name: "Karwan Bazar",
    description: "The busiest wholesale hub in Dhaka with daily updated prices.",
    stats: "120+ updates today",
    icon: <Zap className="inline w-4 h-4 text-red-500 mr-1" />,
    bg: "https://i.ibb.co/fzCctPqq/pexels-sicula-d-664882594-31505955.jpg",
  },
  {
    id: 2,
    name: "New Market",
    description: "Fresh produce & essentials at your fingertips.",
    stats: "80+ updates today",
    icon: <Leaf className="inline w-4 h-4 text-green-500 mr-1" />,
    bg: "https://i.ibb.co/dwQ9zmHJ/istockphoto-1326769094-612x612.jpg",
  },
  {
    id: 3,
    name: "Gulshan Market",
    description: "Premium vendors with quality vegetables & fruits.",
    stats: "95+ updates today",
    icon: <Star className="inline w-4 h-4 text-yellow-400 mr-1" />,
    bg: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=1000",
  },
  {
    id: 4,
    name: "Mirpur Market",
    description: "Affordable prices and a wide variety for daily shopping.",
    stats: "70+ updates today",
    icon: <Coffee className="inline w-4 h-4 text-orange-500 mr-1" />,
    bg: "https://i.ibb.co/mrHtdc3S/istockphoto-518951178-612x612.webp",
  },
  {
    id: 5,
    name: "Sadarghat Market",
    description: "A historic market with diverse vendors and daily updates.",
    stats: "60+ updates today",
    icon: <Zap className="inline w-4 h-4 text-purple-500 mr-1" />,
    bg: "https://i.ibb.co/CpFJtCv7/pexels-wzopg-7733102.jpg",
  },
];

const TrendingMarkets = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-[90%] mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            <TrendingUp className="inline-block w-10 h-10 text-green-600 mb-2" />
            Top <span className="text-green-600">Markets</span>
          </h2>
          <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
            Track the most active markets daily. Stay updated with fresh prices and make smarter shopping decisions!
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {trendingMarkets.map((market) => (
            <div
              key={market.id}
              className="relative group overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-500 bg-gray-800 rounded-[2rem] flex flex-col items-center p-6"
            >
              {/* Circular Image */}
              <img
                src={market.bg}
                alt={market.name}
                className="w-40 h-40 rounded-full object-cover border-4 border-green-500 mb-4"
              />

              {/* Text Content Below */}
              <h3 className="text-xl font-semibold text-white text-center">{market.name}</h3>
              <p className="text-sm text-gray-300 mt-2 text-center">{market.description}</p>
              <p className="mt-3 font-bold text-green-400 flex items-center justify-center text-sm">
                {market.icon} {market.stats}
              </p>
            </div>
          ))}
        </div>

        
      </div>
    </section>
  );
};

export default TrendingMarkets;
