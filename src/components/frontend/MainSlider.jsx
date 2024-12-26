"use client";
import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Image from "next/image"; // Use Next.js Image for optimized images
import Link from "next/link";

export default function MainSlider({ banners }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  // Auto-scroll functionality
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [nextSlide]); // Add nextSlide as a dependency

  return (
    <div
      className="dosis relative w-full h-[400px] md:h-[500px] overflow-hidden"
      data-aos="zoom-in"
      style={{
        backgroundImage: 'url("/images/bg2.jpg")',
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundBlendMode: "overlay",
        backgroundColor: "rgba(29, 106, 238, 0.9)",
      }}
    >
      {/* Slides */}
      <div
        className="flex transition-transform duration-500"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {banners.map((slide, index) => (
          <div
            key={index}
            className="w-full h-full flex-shrink-0 flex items-center justify-between px-6 md:px-12"
          >
            {/* Text Content */}
            <div className="plus_jakarta_sans flex flex-col items-start text-left w-1/2 pl-4">
              <h2
                className="text-2xl md:text-5xl plus_jakarta_sans font-bold text-blue-50 mb-4"
                style={{ lineHeight: "1.3" }}
              >
                {slide.imageDescription}
              </h2>
              <Link href={slide.url} className="bg-blue-900 text-md md:text-lg text-blue-50 py-2 px-6 rounded-md flex items-center gap-2 hover:bg-custom-gray-800">
                {slide.urlName} <FaChevronRight />
              </Link>
            </div>
            {/* Image */}
            <div className="w-1/2 flex justify-center">
              <Image
                src={slide.imageUrl}
                alt="Slide Image"
                width={450}
                height={350}
                unoptimized={true}
                className="h-[350px] md:h-[450px] object-contain"
                priority
              />
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-blue-50 p-2 rounded-full shadow-md hover:bg-gray-200"
        onClick={prevSlide}
      >
        <FaChevronLeft className="text-gray-800" />
      </button>
      <button
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-blue-50 p-2 rounded-full shadow-md hover:bg-gray-200"
        onClick={nextSlide}
      >
        <FaChevronRight className="text-gray-800" />
      </button>

      {/* Scroll Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-2">
        {banners.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full bg-blue-50 transition-all duration-300 ${
              index === currentSlide
                ? "opacity-100 scale-100"
                : "opacity-50 scale-75"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
}
