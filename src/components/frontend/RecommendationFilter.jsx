// components/RecommendationFilter.jsx

import Link from "next/link";

export default function RecommendationFilter({ heading = "", description = "", url = "" }) {

  const categories = [
    "All",
    "Grocery",
    "Fruits",
    "Juices",
    "Vegetables",
    "Snacks",
    "Organic Foods",
  ];

  return (
    <div className="dosis flex justify-between items-center pt-16 pb-10 space-x-4 px-4 dark:text-blue-100">
      {/* Title */}
      <h2 data-aos="fade-up" data-aos-duration="600" className="text-3xl font-bold text-black dark:text-blue-100">{heading ? heading : "Recommended for you"}</h2>

      {/* Categories */}
      {description ? <div data-aos="fade-up"><Link href={`${url ? url : "/"}`} className="dark:hover:text-white hover:text-blue-600 hover:underline font-bold pr-2">View All</Link></div>: <div className="flex flex-wrap gap-4">
        {categories.map((category, index) => (
          <button
            key={index}
            data-aos="fade-up"
            data-aos-duration="600"
            className={`px-4 py-2 rounded-full border text-sm font-medium cursor-pointer ${
              category === "All"
                ? "bg-blue-500 text-white"
                : "border-gray-300 text-gray-700 dark:text-blue-100 "
            } hover:bg-blue-100 dark:hover:bg-custom-gray-800 hover:border-blue-600`}
          >
            {category}
          </button>
        ))}
      </div>}
    </div>
  );
}
