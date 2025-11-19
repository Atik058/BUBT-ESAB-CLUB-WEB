import { useEffect, useState } from "react";

export default function Gallery() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch("/gallery.json")
      .then((res) => res.json())
      .then((data) => setImages(data))
      .catch((err) => console.error("Failed to load gallery:", err));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-8">Club Photo Gallery</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((item) => (
          <div key={item.id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition">
            <figure className="overflow-hidden">
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-56 object-cover hover:scale-110 transition duration-300"
                loading="lazy"
              />
            </figure>
            <div className="card-body p-4">
              <h3 className="card-title text-lg">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
