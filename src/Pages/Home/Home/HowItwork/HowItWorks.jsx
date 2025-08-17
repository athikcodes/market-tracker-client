import { Search, ShoppingCart, TrendingUp } from "lucide-react";

const steps = [
  {
    id: 1,
    icon: <Search className="w-10 h-10 text-green-600" />,
    title: "Discover Markets",
    description: "Browse local markets and see updated prices for fruits, vegetables, and essentials."
  },
  {
    id: 2,
    icon: <ShoppingCart className="w-10 h-10 text-blue-600" />,
    title: "Track Products",
    description: "Follow your favorite products and vendors to get real-time updates on prices."
  },
  {
    id: 3,
    icon: <TrendingUp className="w-10 h-10 text-orange-600" />,
    title: "Make Smart Decisions",
    description: "Compare prices across markets and buy smartly to save money."
  }
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          How <span className="text-green-600">Market Tracker</span> Works
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          Easily track local market prices and make better buying decisions in just 3 simple steps.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.id}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition flex flex-col items-center"
            >
              <div className="mb-4">{step.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{step.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-center">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
