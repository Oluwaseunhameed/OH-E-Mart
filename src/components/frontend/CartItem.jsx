"use client";

import { FaTrashAlt, FaMinus, FaPlus } from "react-icons/fa";
import Link from "next/link";
import { memo, useState, useCallback } from "react";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";

const CartItem = memo(({ item, onIncrement, onDecrement, onRemove }) => {
  const { id, image, name, price, quantity } = item;
  const [isDeleting, setIsDeleting] = useState(false);

  const handleRemove = useCallback(async () => {
    setIsDeleting(true);
    await onRemove();
    setIsDeleting(false);
  }, [onRemove]);

  const commonButtonStyles = "p-2 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700";

  return (
    <tr className="dosis border dark:border-none dark:bg-custom-gray-600 px-4 dark:text-blue-100">
      {/* Product image and name */}
      <td className="flex items-center gap-4 p-4">
        <Link href={`/products/${id}`} className="flex items-center gap-4 hover:underline">
          <Image
            src={image} // Ensure `image` is a valid URL or path
            alt={name} // Accessible alt text
            width={64} // Corresponds to w-16 in Tailwind
            height={64} // Corresponds to h-16 in Tailwind
            unoptimized={true}
            className="object-cover" // Additional styling
          />
          <span>{name}</span>
        </Link>
      </td>
      {/* Price */}
      <td>
        <span className="px-4">{formatPrice(price.toFixed(2))}</span>
      </td>

      {/* Quantity controls */}
      <td>
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={onDecrement}
            className={commonButtonStyles}
            aria-label="Decrease quantity"
            disabled={quantity <= 1 && isDeleting}
          >
            <FaMinus />
          </button>
          <span className="w-8 text-center">{quantity}</span>
          <button
            onClick={onIncrement}
            className={commonButtonStyles}
            aria-label="Increase quantity"
          >
            <FaPlus />
          </button>
        </div>
      </td>

      {/* Total price */}
      <td>
        <span className="px-4">{formatPrice((price * quantity).toFixed(2))}</span>
      </td>

      {/* Remove item */}
      <td className="text-center text-xl px-4">
        <button
          onClick={handleRemove}
          className={`text-red-500 hover:text-red-700 ${isDeleting && "opacity-50 pointer-events-none"}`}
          aria-label="Remove item"
          disabled={isDeleting}
        >
          <FaTrashAlt />
        </button>
      </td>
    </tr>
  );
});

// Add displayName to the component
CartItem.displayName = "CartItem";

export default CartItem;
