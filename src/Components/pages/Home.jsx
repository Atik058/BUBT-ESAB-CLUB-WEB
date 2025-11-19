import React from 'react';
import Banner from '../Header/Banner';
import ClubIntro from '../Header/ClubIntro';
import GalleryCarousel from '../Header/GalleryCarousel';
const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <GalleryCarousel></GalleryCarousel>
            <ClubIntro></ClubIntro>
        </div>
    );
};

export default Home;