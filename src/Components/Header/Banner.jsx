import React from 'react';
import banner from '../../assets/banner.jpg'
const Banner = () => {
    return (
        <div className="relative w-full">
            {/* Image */}
            <img className="w-full h-[400px] object-cover" src={banner} alt="Banner" />

            {/* Text Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-black/40 text-white">
                <h3 className="text-lg md:text-xl font-light tracking-widest mb-2">Welcome to</h3>
                <h1 className="text-3xl md:text-5xl font-bold">ESAB BUBT Unit Face</h1>
            </div>
        </div>

    );
};

export default Banner;