"use client"
import { FaStar } from "react-icons/fa";
import { useState } from "react";

const RatingStars = ({ rating, setRating }) => {
  const [hover, setHover] = useState(null);

  return (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          className={`cursor-pointer ${
            (hover || rating) >= star ? "text-yellow-500" : "text-gray-300 dark:text-blue-100"
          }`}
          size={24}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(null)}
          onClick={() => setRating(star)}
        />
      ))}
    </div>
  );
};

export default RatingStars;
