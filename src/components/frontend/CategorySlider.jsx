"use client";
import { useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

const CategorySlider = ( {categories = []} ) => {

  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    let animationFrame;

    const smoothScroll = () => {
      if (slider) {
        slider.scrollLeft += 1; // Adjust speed here
        if (
          slider.scrollLeft + slider.offsetWidth >=
          slider.scrollWidth
        ) {
          slider.scrollLeft = 0; // Reset to the beginning
        }
      }
      animationFrame = requestAnimationFrame(smoothScroll);
    };

    animationFrame = requestAnimationFrame(smoothScroll);

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  const scroll = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft += direction === "left" ? -200 : 200;
    }
  };

  const bgColors = ['bg-gray-100', 'bg-green-100', 'bg-blue-100', 'bg-yellow-100', 'bg-purple-100'];

  return (
    <div data-aos="zoom-in"
     data-aos-easing="ease-out-cubic" className="relative w-full overflow-hidden pt-10 pb-8 p-4">
      {/* Slider */}
      <div
        ref={sliderRef}
        className="flex gap-14 overflow-x-scroll scrollbar-none py-6 items-center"
        style={{
          scrollbarWidth: 'none', /* For Firefox */
          msOverflowStyle: 'none', /* For Internet Explorer and Edge */
        }}
      >
        {categories.map((category, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center"
          >
            {/* Clickable Image with Link */}
            <Link href={category.href}>
              <div
                className={`w-40 h-40 flex items-center justify-center ${
                  bgColors[index % bgColors.length]
                } border border-dotted rounded-full border-gray-300 dark:border-none cursor-pointer overflow-hidden`}
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  width={160}
                  height={160}
                  unoptimized={true}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <h3 className="text-lg text-black dark:text-blue-100 font-semibold mt-2 cursor-pointer hover:text-blue-600 dark:hover:text-white">
                {category.name}
              </h3>
            </Link>
            <p className="text-sm text-gray-500 dark:text-blue-300 cursor-pointer hover:text-blue-600 dark:hover:text-white">
              {category.products}
            </p>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100"
        onClick={() => scroll("left")}
      >
        <FaChevronLeft />
      </button>
      <button
        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100"
        onClick={() => scroll("right")}
      >
        <FaChevronRight />
      </button>
    </div>
  );
};

export default CategorySlider;
