import React from 'react';
import Banner from '../Banner/Banner';
import HomeProductSection from '../HomeProductSection/HomeProductSection';
import AdvertisementHighlights from './AdvertisementHighlights/AdvertisementHighlights';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <HomeProductSection></HomeProductSection>
            <AdvertisementHighlights></AdvertisementHighlights>
            
        </div>
    );
};

export default Home;