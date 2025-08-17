import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Carousel = () => {
  const images = [
    {
      src: "https://media.istockphoto.com/id/1370911387/photo/work-tools-still-life.jpg?s=612x612&w=0&k=20&c=s2CRTlteoag2rkwISVlTEvZ_XQdkcRxJLhEMRuOXOko=",
      alt: "Image 1",
      link: "/page1",
    },
    {
      src: "https://cdn.pixabay.com/photo/2015/07/28/20/55/tools-864983_1280.jpg",
      alt: "Image 2",
      link: "/page2",
    },
    {
      src: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fjcblhandtools.com%2Fblog%2Fguide-to-workshop-hand-tools%2F&psig=AOvVaw0SNyWzypcSfVQqQz-FA-PO&ust=1739621805916000&source=images&cd=vfe&opi=89978449&ved=0CBQQjRxqFwoTCIiXu7GSw4sDFQAAAAAdAAAAABAh",
      alt: "Image 3",
      link: "/page3",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-auto h-[30rem] overflow-hidden">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {images.map((image, index) => (
          <div key={index} className="w-full h-1/2 flex-shrink-0">
            <Link to={image.link}>
              <img
                src={image.src}
                alt={image.alt}
                className="w-auto h-1/2 object-cover"
              />
            </Link>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="absolute inset-0 flex items-center justify-between px-4">
        <button
          className="bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
          onClick={prevSlide}
        >
          &larr;
        </button>
        <button
          className="bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
          onClick={nextSlide}
        >
          &rarr;
        </button>
      </div>
    </div>
  );
};

export default Carousel;