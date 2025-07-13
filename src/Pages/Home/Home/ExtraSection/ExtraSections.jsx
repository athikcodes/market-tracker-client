import React, { useState } from 'react';

const ExtraSections = () => {
  // Dummy data for market news/articles
  const articles = [
    { id: 1, title: "Market price trends rising in July", summary: "A quick look at July's price increase trends across key vegetables and fruits." },
    { id: 2, title: "Tips to reduce food waste", summary: "Simple yet effective tips to keep your groceries fresh and reduce kitchen waste." },
    { id: 3, title: "Vendor spotlight: Rahim Store", summary: "Meet Rahim Store, known for their fresh produce and fair pricing in Dhaka's New Market." },
    { id: 4, title: "Understanding organic vs. local", summary: "A guide to help you decide between organic labels and locally sourced produce." },
    { id: 5, title: "How to check vegetable freshness", summary: "Learn practical steps to test the freshness of vegetables before buying." },
    { id: 6, title: "Market update: Price drop alert", summary: "Good news for shoppers: prices of common greens dropped last week." },
    { id: 7, title: "Meet the farmers", summary: "A behind-the-scenes look at local farmers bringing produce to your market." },
    { id: 8, title: "Health benefits of seasonal foods", summary: "Discover why eating seasonal produce is great for your health." },
  ];

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 4;
  const indexOfLastArticle = currentPage * articlesPerPage;
  const indexOfFirstArticle = indexOfLastArticle - articlesPerPage;
  const currentArticles = articles.slice(indexOfFirstArticle, indexOfLastArticle);
  const totalPages = Math.ceil(articles.length / articlesPerPage);

  return (
    <div className="space-y-16">

      {/* 📰 Section 1: Market News/Articles with pagination */}
      <section className="p-6 bg-gradient-to-r from-green-50 to-green-100 rounded-2xl shadow">
        <h2 className="text-2xl font-bold text-center mb-6">📢 Market News & Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentArticles.map(article => (
            <div key={article.id} className="p-4 border rounded-xl hover:shadow-lg transition">
              <h3 className="font-semibold text-lg mb-2">{article.title}</h3>
              <p className="text-gray-600">{article.summary}</p>
            </div>
          ))}
        </div>
        {/* Pagination buttons */}
        <div className="flex justify-center mt-6 gap-2">
          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx}
              className={`btn btn-xs ${currentPage === idx + 1 ? 'btn-success' : 'btn-outline'}`}
              onClick={() => setCurrentPage(idx + 1)}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </section>

      {/* 🏆 Section 2: Featured Vendors */}
      <section className="p-6 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-2xl shadow">
        <h2 className="text-2xl font-bold text-center mb-6">🌟 Featured Vendors</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex flex-col items-center text-center p-3 bg-white rounded-xl shadow hover:scale-105 transition">
            <img src="https://i.ibb.co/Yd9D8gL/default-avatar.png" alt="Vendor" className="w-16 h-16 rounded-full mb-2" />
            <h4 className="font-medium">Rahim Store</h4>
            <p className="text-xs text-gray-500">Fresh greens specialist</p>
          </div>
          <div className="flex flex-col items-center text-center p-3 bg-white rounded-xl shadow hover:scale-105 transition">
            <img src="https://i.ibb.co/Yd9D8gL/default-avatar.png" alt="Vendor" className="w-16 h-16 rounded-full mb-2" />
            <h4 className="font-medium">Jahan Market</h4>
            <p className="text-xs text-gray-500">Local fruits expert</p>
          </div>
          <div className="flex flex-col items-center text-center p-3 bg-white rounded-xl shadow hover:scale-105 transition">
            <img src="https://i.ibb.co/Yd9D8gL/default-avatar.png" alt="Vendor" className="w-16 h-16 rounded-full mb-2" />
            <h4 className="font-medium">Nahar Bazar</h4>
            <p className="text-xs text-gray-500">Seasonal vegetables</p>
          </div>
          <div className="flex flex-col items-center text-center p-3 bg-white rounded-xl shadow hover:scale-105 transition">
            <img src="https://i.ibb.co/Yd9D8gL/default-avatar.png" alt="Vendor" className="w-16 h-16 rounded-full mb-2" />
            <h4 className="font-medium">City Super Shop</h4>
            <p className="text-xs text-gray-500">Premium products</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ExtraSections;
