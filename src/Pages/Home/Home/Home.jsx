import React from 'react';
import Banner from '../Banner/Banner';
import HomeProductSection from '../HomeProductSection/HomeProductSection';
import AdvertisementHighlights from './AdvertisementHighlights/AdvertisementHighlights';
import ExtraSections from './ExtraSection/ExtraSections';
import ReviewSection from '../ReviewSection/ReviewSection';
import MarketOverview from '../MarketOverview/MarketOverview';
import TrendingMarkets from '../TrendingMarkets/TrendingMarkets';
import HowItWorks from './HowItwork/HowItWorks';
import AdvertisementWithExtras from '../AdvertisementWithExtras/AdvertisementWithExtras';
import MarqueeSection from '../MaequeeSection/MarqueeSection';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <MarketOverview></MarketOverview>
            <HomeProductSection></HomeProductSection>
            <TrendingMarkets></TrendingMarkets>
            <HowItWorks></HowItWorks>
            <AdvertisementWithExtras></AdvertisementWithExtras>
            <MarqueeSection></MarqueeSection>
            <ReviewSection></ReviewSection>
            
        </div>
    );
};

export default Home;