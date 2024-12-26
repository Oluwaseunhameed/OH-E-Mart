"use client";
import { useState, useEffect } from "react";
import { AiOutlineShoppingCart, AiOutlineHeart, AiOutlineEye, AiOutlineClose } from "react-icons/ai";
import Link from "next/link";
import Image from "next/image";
import { Tooltip as ReactTooltip } from "react-tooltip";
import { formatPrice, getTailwindColor } from "../../lib/utils"
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/redux/slices/cartSlice";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";
import { addToWishlist } from "@/redux/slices/wishlistSlice";
import { useRouter } from "next/navigation";

export default function ProductCard({ products = [], onDelete = false, sortOption, viewMode="grid" }) {
  const dispatch = useDispatch()
  const router = useRouter();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1); // State to manage quantity
  const [selectedColor, setSelectedColor] = useState(null); // State for selected color
  const [selectedSize, setSelectedSize] = useState(null); // State for selected size
  const [sortedProducts, setSortedProducts] = useState(products);
  const [activeImage, setActiveImage] = useState(null);
  const [loading, setLoading] = useState(true);

  const wishlist = useSelector((state) => state.wishlist.items);
  const {data: session} = useSession()

  const closeModal = () => {
    setSelectedProduct(null);
    setQuantity(1);
    setSelectedColor(null);
    setSelectedSize(null);
    setActiveImage(null);
  };

  const handleImageLoad = () => {
    setLoading(false);
  };

  // Check if the product is already in the wishlist
  // const isProductInWishlist = selectedProduct
  //   ? wishlist.some((item) => item.id === selectedProduct.id)
  //   : false;

  // async function handleRemoveFromWishlist(product) {
  //   try {
  //     // router.push(`/`)
  //     toast.success("Product removed from Wishlist");
  //     const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  //     const wishlistItems = Array.isArray(product.Wishlist) ? product.Wishlist : [];
  //     // Find the wishlist item ID from the array
  //     const wishlistItem = wishlistItems.find(item => item.productId === product.id);
  //     await fetch(`${baseUrl}/api/wishlist/${wishlistItem?.id}`, {
  //       method: "DELETE",
  //       headers: { "Content-Type": "application/json" }
  //     });
  //     dispatch(removeFromWishlist(product));
  //   } catch (error) {
  //     console.error("Error removing product from wishlist", error.message || error);
  //     toast.error("Network error. Please try again.");
  //   }
  // }

  async function handleAddToWishlist(product) {
    try {
      const isProductInWishlist = wishlist.some((item) => item.id === product.id)
      if (!isProductInWishlist) {
        dispatch(addToWishlist(product));
        toast.success("Product Added to Wishlist");
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
        await fetch(`${baseUrl}/api/wishlist`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: session?.user?.id, productId: product?.id }),
        });
      } else {
        toast.error("Product has already been added to Wishlist");
      }
    } catch (error) {
      console.error("Error adding product to wishlist", error.message || error);
      toast.error("Network error. Please try again.");
    }
  }

  function handleAddToCart(product) {
    const productToDispatch = {
      id: product?.id,
      name: product?.name || product?.productTitle,
      price: parseFloat(product?.price) || parseFloat(product?.productSalePriceDisc),
      image: product?.images[0] || product?.imageUrls[0],
      quantity: 1, // Default quantity to add to the cart
      ...(selectedColor && selectedSize && {
        colorSize: { color: selectedColor, size: selectedSize }
      }),
      stockQuantity: product?.stockQuantity,
      stockStatus: product?.stockStatus,
    };
    dispatch(addToCart(productToDispatch));
    toast.success("Item added Successully")
  }

  useEffect(() => {
    let sorted = [...products];
    switch (sortOption) {
      case "nameAsc":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "nameDesc":
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "priceAsc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "priceDesc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }
    setSortedProducts(sorted);
  }, [products, sortOption]);

  const handleThumbnailClick = (image) => {
    setActiveImage(image);
  };

  if (!sortedProducts.length) {
    return <div>No products available.</div>;
  }

  return (
    <>
      <div
        // data-aos="zoom-in"
        // data-aos-duration="1000"
        className={`relative grid ${
          viewMode === "grid" ? "grid-cols-2 sm:grid-cols-2 md:grid-cols-5 gap-6" : "grid-cols-1 gap-4"
        } p-4 dosis`}
      >
        {sortedProducts.map((product) => {
        return (
          <div
            key={product.id}
            className={`relative group hover:shadow-md rounded-lg dark:border dark:border-blue-950 cursor-pointer ${
              viewMode === "list" ? "flex items-center" : ""
            }`}
          >
            {/* Delete Icon */}
            {onDelete && (
              <button
                onClick={() => handleRemoveFromWishlist(product)}
                className="absolute top-1 z-[140] right-1 p-1 bg-gray-500 text-white border-3 rounded-full shadow hover:bg-red-500"
              >
                <AiOutlineClose className="text-lg" />
              </button>
            )}

            {/* Badge */}
            {product.badge && (
              <div className="absolute top-1 left-1 z-[140] bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                {product.badge}
              </div>
            )}

            {/* Image Wrapper */}
            <Link href={`/products/${product.slug}`} className={`${viewMode === "list" ? "w-1/5" : ""}`}>
              <div className="relative w-full pb-[100%] overflow-hidden flex items-center justify-center p-4 bg-white">
                <Image
                  src={product.images[0] || "/images/placeholder.png"}
                  alt={product.name || "Product"}
                  className={`transition-transform duration-300 group-hover:scale-110 ${
                    viewMode === "list" ? "w-35 h-35" : "w-full h-full"
                  } object-contain`}
                  fill
                  unoptimized={true}
                />
              </div>
            </Link>
            {/* Product Details */}
            <div className={`${viewMode === "list" ? "ml-4 w-2/3" : "p-4"}`}>
              {/* Product Name */}
              <h3 className="text-lg font-medium text-gray-700 dark:text-blue-100 truncate hover:text-blue-600">
                {product.name || "Leather Belt for Men"}
              </h3>

              {/* Price */}
              <div className="text-sm mt-2 space-x-2">
                <span className="dark:text-white text-lg font-bold text-gray-900">
                  <span className="text-xl">{formatPrice(product?.price) || "₦20000"}</span>
                </span>
                <span className="line-through text-gray-400 dark:text-blue-200 mr-2">
                  {formatPrice(product?.originalPrice) || "₦15000"}
                </span>
              </div>

              {/* Star Ratings */}
              <div className="flex items-center mt-2 text-yellow-500">
                {product?.rating}{" "}{product?.totalReviews && `(${product?.totalReviews})`}
              </div>
            </div>
            {/* Hover Actions */}
            <div
              className={`absolute ${
                viewMode === "list" ? "left-2 sm:left-4 md:left-2 top-1/5 transform -translate-y-1/2" : "right-2 top-20"
              } transition-all duration-300 flex flex-col items-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 translate-y-0 sm:-translate-y-8 sm:group-hover:translate-y-0`}
            >
              {/* Cart Icon */}
              <button>
                <div
                  data-tooltip-id="add-to-cart"
                  data-tooltip-content="Add to Cart"
                  onClick={() => handleAddToCart(product)}
                  className="p-2 bg-gray-100 dark:bg-custom-gray-800 dark:hover:bg-custom-gray-800 rounded-full shadow hover:bg-gray-200"
                >
                  <AiOutlineShoppingCart className="text-lg text-gray-600 dark:text-blue-100 dark:hover:text-white hover:text-blue-600" />
                </div>
              </button>

              {/* Wishlist Icon */}
              <div
                data-tooltip-id="add-to-wishlist"
                data-tooltip-content="Add to Wishlist"
                onClick={() => handleAddToWishlist(product)}
                className="p-2 bg-gray-100 dark:bg-custom-gray-800 dark:hover:bg-custom-gray-800 rounded-full shadow hover:bg-gray-200"
              >
                <AiOutlineHeart className="text-lg text-gray-600 dark:text-blue-100 hover:text-blue-600 dark:hover:text-white" />
              </div>

              {/* View Icon */}
              <div
                data-tooltip-id="view-product"
                data-tooltip-content="View Product"
                className="bg-gray-100 dark:bg-custom-gray-800 dark:hover:bg-custom-gray-800 rounded-full shadow hover:bg-gray-200"
              >
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="p-2 rounded-full"
                >
                  <AiOutlineEye className="text-lg text-gray-600 dark:text-blue-100 hover:text-blue-600 dark:hover:text-white" />
                </button>
              </div>
            </div>
          </div>
        )})}

        {/* Initialize React-Tooltip */}
        <ReactTooltip id="add-to-cart" />
        <ReactTooltip id="add-to-wishlist" />
        <ReactTooltip id="view-product" />
      </div>
      {/* Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black bg-opacity-50"
          data-aos="zoom-in" data-aos-duration="500"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeModal();
            }
          }}
        >
          <div className="bg-white dark:bg-custom-gray-800 rounded-lg max-w-2xl w-full p-6 relative">
            <button
              className="absolute top-2 right-2 text-gray-500 dark:text-blue-100 dark:hover:text-white hover:text-gray-800"
              onClick={closeModal}
            >
              <AiOutlineClose size={24} />
            </button>

            {/* Loader while loading */}
            {loading && (
              <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 dark:bg-opacity-90">
                <div className="loader border-4 border-t-4 border-gray-200 rounded-full w-12 h-12 animate-spin"></div>
              </div>
            )}

            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <Image
                  src={activeImage || selectedProduct.images[0] || "/images/placeholder.png"}
                  alt={selectedProduct.name || "Product"}
                  className="object-contain rounded-lg"
                  width={300}
                  height={300}
                  unoptimized={true}
                  onLoad={handleImageLoad}
                />
                <div className="flex gap-2 mt-4 w-[300px]">
                  {selectedProduct.images?.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedProduct({ ...selectedProduct, image: img })}
                      className="border rounded-md overflow-hidden w-16 h-16 flex items-center justify-center"
                    >
                      <Image
                        src={img || "/images/placeholder.png"}
                        alt={`Thumbnail ${index}`}
                        className="object-cover"
                        width={64}
                        height={64}
                        onClick={() => handleThumbnailClick(img)}
                        onLoad={handleImageLoad}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1">
                <h2 className="text-xl font-bold mb-4 dark:text-white ">{selectedProduct.name}</h2>
                <p className="text-gray-600 dark:text-blue-200 mb-4">{selectedProduct.description}</p>
                <div className="text-lg font-semibold mb-4">
                  <span className="line-through text-gray-400 dark:text-blue-200 mr-2">
                    {formatPrice(selectedProduct.originalPrice)}
                  </span>
                  <span className="dark:text-blue-100">{formatPrice(selectedProduct.price)}</span>
                </div>
                
                { selectedProduct.colors &&
                  <div className="flex gap-4 items-center mb-4 dark:text-blue-300">
                    <span>Color:</span>
                    {selectedProduct.colors?.map((color, index) => (
                      <span
                        key={index}
                        onClick={() => setSelectedColor(color)}
                        style={{
                          backgroundColor: getTailwindColor(color),
                          border: selectedColor === color ? "2px solid grey" : "none",
                        }}
                        className="w-6 h-6 rounded-full cursor-pointer border-2"
                      />
                    ))}
                  </div>
                }

                { selectedProduct.sizes && <div className="flex gap-4 items-center mb-6 dark:text-blue-300">
                  <span>Size:</span>
                  {selectedProduct.sizes?.map((size, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded-md hover:bg-gray-100 dark:hover:bg-blue-700 dark:hover:text-white ${
                        selectedSize === size ? "bg-gray-200 dark:bg-blue-700 dark:text-white" : ""
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>}

                <div className="flex flex-col items-center gap-4 mb-6">
                  {/* <div className="flex items-center gap-2">
                    <span
                      className="flex items-center space-x-1 cursor-pointer group"
                      // onClick={handleToggle}
                    >
                      {isProductInWishlist ? (
                        <FaHeart
                          className="text-blue-500 text-lg md:text-xl group-hover:text-blue-600"
                          onClick={() => handleRemoveFromWishlist(selectedProduct)}
                        />
                      ) : (
                        <FiHeart
                          onClick={() => handleAddToWishlist(selectedProduct)}
                          className="text-gray-700 dark:text-blue-100 text-lg md:text-xl group-hover:text-blue-600 dark:group-hover:text-white"
                        />
                      )}
                    </span>
                  </div> */}
                  <button className="w-full py-2 px-6 bg-blue-600 text-white rounded-lg hover:bg-blue-700" onClick={() => handleAddToCart(selectedProduct)}>
                    Add to Cart
                  </button>
                  <Link href={`/products/${selectedProduct?.id}`} className="w-full text-center py-2 px-6 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    View Product Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}