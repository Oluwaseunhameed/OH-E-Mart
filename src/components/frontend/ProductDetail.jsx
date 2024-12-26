"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { FaLock, FaTruck, FaRuler, FaUndo, FaHeart } from "react-icons/fa";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import ProductDescription from "@/components/frontend/ProductDescription";
import ColorSizeCheckboxes from "./ColorSizeCheckboxes";
import { FiHeart } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { addToWishlist, removeFromWishlist } from "@/redux/slices/wishlistSlice";
import { addToCart } from "@/redux/slices/cartSlice";
import toast from "react-hot-toast";
import { getAverageRating, getStarDisplay } from "@/lib/utils";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function ProductDetail({ product = {} }) {
  const [selectedImage, setSelectedImage] = useState(product.imageUrls[0]);
  const [quantity] = useState(1);
  const [isFavorited, setIsFavorited] = useState(false);
  const [selectedColor, setSelectedColor] = useState(null); // State for color
  const [selectedSize, setSelectedSize] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const dispatch = useDispatch();  // Get the dispatch function

  const wishlist = useSelector((state) => state.wishlist.items);

  const {data: session} = useSession()

  const { handleSubmit } = useForm();

  const averageRating = getAverageRating(product?.reviews);
  const starDisplay = getStarDisplay(averageRating);
  const totalComments = product?.reviews.length;

  // Check if the product is already in the wishlist
  const isProductInWishlist = wishlist.some((item) => item.id === product.id);

  const handleToggle = async () => {
    try {
      setLoading(true);  // Set loading state to true when starting the process
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
      // Ensure Wishlist is an array before calling .find()
      const wishlistItems = Array.isArray(product.Wishlist) ? product.Wishlist : [];

      // Find the wishlist item ID from the array
      const wishlistItem = wishlistItems.find(item => item.productId === product.id);
      const url = isProductInWishlist
        ? `${baseUrl}/api/wishlist/${wishlistItem?.id}`
        : `${baseUrl}/api/wishlist`;
      const method = isProductInWishlist ? "DELETE" : "POST";
      const body = isProductInWishlist
        ? undefined
        : JSON.stringify({ userId: session?.user?.id, productId: product?.id });

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body,
      });

      const result = await response.json();

      if (response.ok) {
        // Dispatch the appropriate action based on whether the product is in the wishlist
        if (isProductInWishlist) {
          dispatch(removeFromWishlist(product));
          toast.success(result.message || "Product Removed from Wishlist");
          router.push(`/products/${product.slug}`)
        } else {
          dispatch(addToWishlist(product));
          toast.success(result.message || "Product Added to Wishlist");
          router.push(`/products/${product.slug}`)
          // router.reload()
        }
        setIsFavorited(!isFavorited);  // Toggle the favorited state
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch (error) {
      console.error("Error adding / removing product", error.message || error);
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false); 
    }
  };

  const Thumbnail = ({ img, isActive, onClick }) => (
    <div
      className={`relative w-16 h-16 rounded-lg cursor-pointer border ${
        isActive ? "border-2 border-blue-900 dark:border-blue-600" : "border-gray-200 dark:border-blue-900"
      }`}
      onClick={onClick}
    >
      <Image src={img || "/images/placeholder.png"} alt="Thumbnail" fill className="rounded-lg object-contain" unoptimized />
    </div>
  );

  // const SizeButton = ({ size, isSelected, onClick }) => (
  //   <button
  //     onClick={onClick}
  //     className={`px-4 py-2 rounded-md border ${
  //       isSelected ? "bg-blue-900 text-white" : "bg-white text-black"
  //     } transition`}
  //   >
  //     {size}
  //   </button>
  // );

  // const ColorCircle = ({ color, isSelected, onClick }) => (
  //   <div
  //     onClick={onClick}
  //     className={`w-8 h-8 rounded-full cursor-pointer border ${
  //       isSelected ? "border-black dark:border-blue-200 dark:border-4" : "border-gray-300"
  //     }`}
  //     style={{ backgroundColor: color }}
  //   />
  // );

  const FeatureCard = ({ feature, icon }) => (
    <div className="flex items-center gap-4 p-2 rounded-md">
      <span className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-blue-900">
        {icon}
      </span>
      <span className="text-gray-700 dark:text-blue-50 font-medium">{feature}</span>
    </div>
  );

  // Handle adding product to the cart
  const handleAddToCart = () => {
    const cartItem = {
      id: product.id,
      name: product.productTitle,
      price: product.productSalePriceDisc,
      image: product.imageUrls[0],
      stockQuantity: product.stockQuantity,
      stockStatus: product.stockStatus,
      quantity: quantity,
      ...(selectedColor && selectedSize && {
        colorSize: { color: selectedColor, size: selectedSize }
      }),
    };

    console.log("SHOW CART ???????? ", cartItem)

    dispatch(addToCart(cartItem)); // Dispatch action to add item to the cart
    toast.success("Product added to cart!");
  }

  return (
    <div className="dosis bg-white dark:bg-custom-gray-800 p-4 md:p-10">
      <div className="rounded-lg overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Left Section */}
          <div className="md:col-span-6 flex flex-row gap-4 py-4">
            <div className="flex flex-col gap-2">
              {product?.imageUrls.map((img, index) => (
                <Thumbnail
                  key={index}
                  img={img}
                  isActive={selectedImage === img}
                  onClick={() => setSelectedImage(img)}
                />
              ))}
            </div>

            <div className="relative w-full h-[36rem] rounded-lg overflow-hidden">
              <Zoom>
                <Image src={selectedImage || "/images/placeholder.png"} alt="Product Image" fill className="rounded-lg object-contain" unoptimized />
              </Zoom>
            </div>
          </div>

          {/* Right Section */}
          <div className="md:col-span-6 py-4 px-6 leading-loose dark:text-blue-50">
            <h1 className="text-2xl font-bold mb-2">{product.productTitle || "Product Title"}</h1>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-yellow-500">{starDisplay}</span>
              <span className="text-gray-500 dark:text-blue-200">
                ({isNaN(averageRating) || averageRating === null ? "No rating" : averageRating})
              </span>
              <span className="text-gray-500 dark:text-blue-200">
                {totalComments} comment(s)
              </span>
            </div>

            <ColorSizeCheckboxes
              colorSize={product?.colorSize}
              setSelectedColor={setSelectedColor}
              setSelectedSize={setSelectedSize}
            />

            <div className="flex items-center gap-4 mb-4">
              {loading ? (
                <div className="flex items-center justify-center">
                  <svg
                    className="w-5 h-5 mr-2 text-gray-700 dark:text-white animate-spin"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    ></path>
                  </svg>
                  
                </div>
              ) : (<span
                className="flex items-center space-x-1 cursor-pointer group"
                onClick={handleToggle}
              >
                {isProductInWishlist ? (
                  <FaHeart
                    className="text-blue-500 text-lg md:text-xl group-hover:text-blue-600"
                  />
                ) : (
                  <FiHeart
                    className="text-gray-700 dark:text-blue-100 text-lg md:text-xl group-hover:text-blue-600 dark:group-hover:text-white"
                  />
                )}
              </span>)}
              <button
                onClick={handleSubmit(handleAddToCart)}
                className="bg-blue-900 text-white px-6 py-2 rounded-md flex items-center gap-2 hover:bg-blue-950 transition"
              >
                <AiOutlineShoppingCart /> Add To Cart
              </button>
              <span className="text-xl font-semibold">N{product?.productSalePriceDisc}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8 border-t dark:border-blue-900 pt-8">
              {[
                { feature: "Secure Payment", icon: <FaLock /> },
                { feature: "Shipping", icon: <FaTruck /> },
                { feature: "Size & fit", icon: <FaRuler /> },
                { feature: "Free Returns", icon: <FaUndo /> },
              ].map(({ feature, icon }) => (
                <FeatureCard key={feature} feature={feature} icon={icon} />
              ))}
            </div>
          </div>
        </div>
        <ProductDescription product={product}/>
      </div>
    </div>
  );
}
