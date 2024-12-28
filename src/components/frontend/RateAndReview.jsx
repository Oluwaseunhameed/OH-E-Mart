"use client"
import { useState } from "react";
import Image from "next/image";
import RatingStars from "@/components/frontend/RatingStars";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const RateAndReview = ({ closeModal, item }) => { // Accept closeModal as a prop
  const router = useRouter();
  const [rating, setRating] = useState(0);
  // const [reviewTitle, setReviewTitle] = useState("");
  const [reviewDetail, setReviewDetail] = useState("");
  const [loading, setLoading] = useState(false);

  const { data: session } = useSession(); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    try {
      const review = {
        productId: item?.product?.id,
        orderId: item?.orderId,
        userId: session?.user?.id,
        rating,
        comment: reviewDetail,
      };
      console.log("Review Submitted: ", review);

      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
      const response = await fetch(`${baseUrl}/api/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(review),
      });

      const result = await response.json();
      if (response.ok) {
        toast.success(result.message || "Review Submitted Successfully");
        router.push(`/customer/orders/${result?.review?.orderId}`)
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch (error) {
      console.error("Error saving review:", error.message || error);
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
      setRating(0);
      setReviewDetail("");
      closeModal();
    }
  };

  return (
    <div className="dark:bg-custom-gray-600">
      <h1 className="text-xl font-semibold mb-4">Rate & Review</h1>
      <div className="flex items-center space-x-4 mb-4">
        <Image
          src={item?.product?.imageUrls[0]}
          alt={item?.product?.productTitle}
          width={60}
          height={60}
          unoptimized={true}
          className="rounded"
        />
        <div>
          <p className="font-semibold text-gray-800 dark:text-blue-50">
            {item?.product?.productTitle}
          </p>
          <RatingStars rating={rating} setRating={setRating} />
          <p className="text-sm text-gray-500 dark:text-blue-50 mt-1">
            {rating === 0 ? "Rate this product" : `You rated: ${rating} star${rating > 1 ? "s" : ""}`}
          </p>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="reviewDetail" className="block text-gray-700 font-medium dark:text-blue-50">
            Review Comment
          </label>
          <textarea
            id="reviewDetail"
            value={reviewDetail}
            onChange={(e) => setReviewDetail(e.target.value)}
            placeholder="Write your review"
            className="w-full px-4 py-2 border border-gray-300 dark:border-blue-950 dark:bg-custom-gray-800 rounded mt-2"
          />
        </div>
        <div className="flex justify-end">
          <button type="submit" disabled={loading} className="bg-blue-900 text-white py-2 px-4 rounded hover:bg-blue-600">
            {loading ? "Please wait, Review is being submitted..." : "Submit Review"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default RateAndReview;
