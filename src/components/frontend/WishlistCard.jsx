// components/ProductCard.jsx
"use client"
import Link from "next/link";
import Image from "next/image";
import { FiTrash2 } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { convertIsoDateToNormal, formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { removeFromWishlist } from "@/redux/slices/wishlistSlice";
// import { addToCart } from "@/redux/slices/cartSlice";

const WishlistCard = ({ product, realProduct }) => {
  const { addedAt, slug, productTitle, wishlistId, image, productPriceBfDisc, productSalePriceDisc, stockStatus } = product;
  const router = useRouter();
  const dispatch = useDispatch()

  async function handleRemoveFromWishlist() {
    try {
      dispatch(removeFromWishlist(realProduct));
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
      await fetch(`${baseUrl}/api/wishlist/${wishlistId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" }
      });
      toast.success("Product removed from Wishlist");
      router.push(`/customer/wishlist`)
    } catch (error) {
      console.error("Error removing product from wishlist", error.message || error);
      toast.error("Network error. Please try again.");
    }
  }

  return (
    <div className="flex items-start justify-between border rounded-lg shadow-sm p-4 mb-4 bg-white dark:bg-custom-gray-600 dark:border-blue-950">
      {/* Product Image */}
      <div className="w-24 h-24 flex-shrink-0 relative">
        <Image
          src={image}
          alt={productTitle}
          fill
          unoptimized={true}
          className="rounded-md object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 px-4">
        <Link href={`/products/${slug}`}>
        <h3 className="text-lg font-medium text-gray-800 hover:text-blue-900 dark:text-blue-50 hover:underline">
          {productTitle}
        </h3>
        </Link>
        <p className="text-sm text-gray-500 dark:text-blue-100 mt-1">
          Product Status: <span className="font-semibold text-gray-700 dark:text-blue-50">{stockStatus}</span>
        </p>

        {/* Pricing */}
        <div className="flex items-center mt-2 space-x-2">
          <span className="text-lg font-bold text-gray-800 dark:text-blue-50">{formatPrice(productSalePriceDisc)}</span>
          <span className="text-sm text-gray-400 dark:text-blue-100 line-through">{formatPrice(productPriceBfDisc)}</span>
        </div>
        <p className="text-sm text-gray-500 dark:text-blue-100 mt-1">
          Added to Wishlist: <span className="font-semibold text-gray-700 dark:text-blue-100">{convertIsoDateToNormal(addedAt)}</span>
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col items-end space-y-2">
        <button onClick={handleRemoveFromWishlist} className="text-red-500 text-sm flex items-center">
          <FiTrash2 className="mr-1" />
          REMOVE
        </button>
        <Link href={`/products/${slug}`} className="bg-blue-900 text-white px-4 py-2 rounded-md shadow-md hover:bg-blue-700 transition">
          BUY NOW
        </Link>
      </div>
    </div>
  );
};

export default WishlistCard;
