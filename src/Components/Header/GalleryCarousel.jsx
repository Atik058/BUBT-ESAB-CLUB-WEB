import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const GalleryCarousel = () => {
  const [images, setImages] = useState([]);
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  // Fetch first 5 images from gallery.json
  useEffect(() => {
    fetch("/gallery.json") // adjust if your JSON path differs
      .then((res) => res.json())
      .then((data) => setImages(data.slice(0, 5)))
      .catch((err) => console.error("Failed to load gallery:", err));
  }, []);

  // Infinite scroll using duplicated images for smooth loop
  useEffect(() => {
    if (!scrollRef.current || images.length === 0) return;

    const container = scrollRef.current;
    const speed = 1; // pixels per interval
    let animationFrame;

    const scrollStep = () => {
      container.scrollLeft += speed;
      // reset scroll to start seamlessly
      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      }
      animationFrame = requestAnimationFrame(scrollStep);
    };

    animationFrame = requestAnimationFrame(scrollStep);

    return () => cancelAnimationFrame(animationFrame);
  }, [images]);

  // Duplicate images to create seamless loop
  const displayImages = [...images, ...images];

  return (
    <div className="bg-base-100 py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#235f7b] mb-8 text-center">
          Club Gallery
        </h2>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-hidden whitespace-nowrap scroll-smooth relative"
        >
          {displayImages.map((img, idx) => (
            <div
              key={idx}
              className="inline-block min-w-[300px] md:min-w-[350px] rounded-3xl overflow-hidden shadow-xl transform hover:scale-105 transition duration-500 bg-base-200"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-64 md:h-80 object-cover"
              />
              <p className="text-center text-gray-600 py-2 font-medium">
                {img.title}
              </p>
            </div>
          ))}
        </div>

        {/* Explore More Button */}
        <div className="text-center mt-8">
          <button
            onClick={() => navigate("/gallary")}
            className="btn btn-primary btn-lg px-8"
          >
            Explore More
          </button>
        </div>
      </div>
    </div>
  );
};

export default GalleryCarousel;
