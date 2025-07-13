import React from 'react';
import Slider from "react-slick";
import { useQuery } from '@tanstack/react-query';
import axiosSecure from '../../../../hooks/axiosSecure';


const AdvertisementHighlights = () => {
  const { data: ads = [], isLoading } = useQuery({
    queryKey: ['approvedAds'],
    queryFn: async () => {
      const res = await axiosSecure.get('/advertisements/approved');
      return res.data;
    }
  });

  if (isLoading) return <p className="text-center">Loading advertisements...</p>;
  if (ads.length === 0) return <p className="text-center text-gray-500">No advertisements found.</p>;

  const settings = {
    dots: true,               // bottom dots
    infinite: true,           // loop forever
    speed: 1000,              // slide speed
    slidesToShow: 1,          // one at a time
    slidesToScroll: 1,
    autoplay: true,           // enable autoplay
    autoplaySpeed: 2000,      // 3 seconds
    arrows: false,            // hide arrows (can enable if you like)
    pauseOnHover: true        // stop on hover
  };

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center"></h2>
      <Slider {...settings}>
        {ads.map((ad) => (
          <div key={ad._id} className="px-2">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col items-center">
              <img
                src={ad.image || "https://via.placeholder.com/600x300?text=No+Image"}
                alt={ad.title}
                className="w-full max-h-64 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold mb-1">{ad.title}</h3>
                <p className="text-gray-600 text-sm">{ad.description}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default AdvertisementHighlights;
