import { BsCheckCircle } from "react-icons/bs";
import { getStarDisplay } from "@/lib/utils";

const ReviewCard = ({ review }) => {
  // Extracting the necessary data from the review object
  const { rating, comment, createdAt, user } = review;
  const { name } = user; // User name

  // Convert createdAt to a readable date format (optional)
  const formattedDate = new Date(createdAt).toLocaleDateString();

  return (
    <div className="border-b dark:border-blue-900 dark:text-blue-50 rounded-lg shadow-md md:p-6">
      {/* Star Ratings */}
      <div className="flex items-center space-x-1 mb-2 text-yellow-500">
        {/* {Array.from({ length: rating }).map((_, index) => (
          <FaStar key={index} className="text-yellow-400" />
        ))} */}
        {getStarDisplay(rating)}
      </div>

      {/* Title (User Name) */}
      <h3 className="text-lg font-semibold mb-2">{comment}</h3>

      {/* Footer */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center text-gray-500 dark:text-blue-200 text-md">
        <span>{formattedDate} by {name}</span>

        {/* Verified Purchase */}
        <div className="flex items-center mt-2 md:mt-0 text-green-500 font-bold">
          <BsCheckCircle className="mr-1 font-bold" />
          <span>Verified Purchase</span>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
