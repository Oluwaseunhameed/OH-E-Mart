"use client";
import { FaLock } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import CustomButton from "../CustomButton";
import { setTotalAmount } from "@/redux/slices/checkoutSlice";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/utils";

const CartSummary = () => {
  const dispatch = useDispatch();
  const router = useRouter()
  // Retrieve cart items and checkout data from Redux
  const cartItems = useSelector((state) => state.cart.cart) || [];
  const checkoutData = useSelector((state) => state.checkout.formData);

  // Calculate total quantity and amount
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Update totalAmount in checkout slice whenever it changes
  useEffect(() => {
    dispatch(setTotalAmount(totalAmount));
  }, [totalAmount, dispatch]);

  const handleClick = () => {
    router.push("/cart")
  }

  return (
    <div className="bg-blue-100 dark:bg-custom-gray-800 border dark:border-blue-800 text-gray-700 dark:text-blue-50 flex justify-between items-center px-4 mx-4 py-8 rounded-lg shadow-md md:flex-row flex-col md:gap-0 gap-3">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 dark:bg-blue-900 text-white w-10 h-10 flex items-center justify-center rounded-full">
          <FaLock className="text-lg" />
        </div>
        <p className="text-gray-700 dark:text-blue-50 text-sm md:text-base">
          You have <span className="font-medium">{totalQuantity} items</span> in your cart. Sub-total is {formatPrice(checkoutData?.subtotal)}. Total is{" "}
          <span className="font-bold text-gray-800 dark:text-blue-50">
            {formatPrice(checkoutData?.total?.toFixed(2)) || "0.00"}
          </span>.
        </p>
      </div>

      {/* Right Section */}
      <CustomButton
        type="button"
        variant="primary"
        className="bg-blue-600 hover:bg-blue-900 text-white font-semibold text-sm md:text-base px-4 py-2 rounded-md"
        onClick={handleClick}
      >
        Edit Cart
      </CustomButton>
    </div>
  );
};

export default CartSummary;
