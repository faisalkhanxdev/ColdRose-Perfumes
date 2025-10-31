import React, { useState, useEffect } from "react";

const Hero = () => {
  const images = [
    "https://images.pexels.com/photos/8450327/pexels-photo-8450327.jpeg",
    "https://images.pexels.com/photos/8450539/pexels-photo-8450539.jpeg",
    "https://images.pexels.com/photos/3774946/pexels-photo-3774946.jpeg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative w-full h-[calc(100vh-64px)] md:h-[calc(100vh-88px)] overflow-hidden">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Slide ${index}`}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Overlay Title */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-black/30 px-6">
        <h1 className="text-white text-5xl md:text-8xl font-playfair italic mb-6">
          Essence of Elegance
        </h1>

        <p className="text-gray-100 text-xs md:text-lg max-w-4xl leading-relaxed mb-10">
          Immerse yourself in a symphony of delightful notes that dance upon
          your skin. Our perfume blends artistry and passion, capturing the
          essence of elegance, femininity, and allure. Enchanting aromas
          transport you.
        </p>

        <button className="border text-sm md:text-lg cursor-pointer border-white text-white px-6 py-3 rounded hover:bg-white hover:text-black transition-all duration-300">
          Shop Collection
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center space-x-3">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentIndex === index
                ? "bg-white scale-125"
                : "bg-white/50 hover:bg-white/80"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Hero;
