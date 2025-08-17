import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Rahim Uddin",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    comment:
      "This market tracker app significantly improves my daily shopping efficiency. Accurate prices and insights make decision-making easier.",
    rating: 5,
  },
  {
    id: 2,
    name: "Shamima Akter",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    comment:
      "A highly intuitive platform! The interface is clean, and prices are updated reliably every day.",
    rating: 4,
  },
  {
    id: 3,
    name: "Kamal Hossain",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
    comment:
      "Charts and insights are excellent. I can quickly compare prices across multiple markets.",
    rating: 5,
  },
  {
    id: 4,
    name: "Nusrat Jahan",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    comment:
      "The ultimate platform for market tracking. Saves time and provides confidence before purchases.",
    rating: 5,
  },
];

const ReviewSection = () => {
  return (
    <section className="py-16 bg-gray-100 dark:bg-gray-900 ">
      <div className="max-w-[90%] mx-auto px-4">
        {/* <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12 text-green-600">
          What Our Users Say
        </h2> */}

        <div className="grid md:grid-cols-4 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white dark:bg-gray-800 rounded-3xl shadow-md hover:shadow-xl transform hover:-translate-y-2 hover:bg-green-50 dark:hover:bg-gray-700 transition-all duration-300 p-6 flex flex-col items-center text-center"
            >
              <img
                src={review.image}
                alt={review.name}
                className="w-16 h-16 rounded-full border-2 border-green-400 mb-4 object-cover"
              />
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">{review.name}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{review.comment}</p>
              <div className="flex gap-1 text-yellow-400">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star key={idx} size={18} fill="currentColor" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
