import React from 'react';
import Banner from '../Banner/Banner';
import HomeProductSection from '../HomeProductSection/HomeProductSection';
import AdvertisementHighlights from './AdvertisementHighlights/AdvertisementHighlights';
import ExtraSections from './ExtraSection/ExtraSections';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <HomeProductSection></HomeProductSection>
            <AdvertisementHighlights></AdvertisementHighlights>
            <ExtraSections></ExtraSections>
            
        </div>
    );
};

export default Home;