import React from 'react';
import AdvertisementHighlights from '../Home/AdvertisementHighlights/AdvertisementHighlights';
import ExtraSections from '../Home/ExtraSection/ExtraSections';


const AdvertisementWithExtras = () => {
  return (
    <section className="py-10 bg-gray-100">
      <div className="max-w-[95%] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* Left: Advertisement Slider */}
          <div className="lg:w-1/2">
            <AdvertisementHighlights />
          </div>

          {/* Right: Extra Sections */}
          <div className="lg:w-1/2">
            <ExtraSections />
          </div>

        </div>
      </div>
    </section>
  );
};

export default AdvertisementWithExtras;
