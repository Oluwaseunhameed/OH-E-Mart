import Image from "next/image";
import Link from "next/link";
import { FaTimes } from "react-icons/fa";

export default function CartSidebar({ isOpen, toggleCart }) {
  const products = [
    {
      id: 1,
      name: "T-shirt For Women",
      price: 76.0,
      quantity: 1,
      image: "/images/lady-slide.png",
    },
    {
      id: 2,
      name: "Women Leather Shoes",
      price: 64.0,
      quantity: 1,
      image: "/images/laptop-slide6.png",
    },
    {
      id: 3,
      name: "Girls Nylon Purse",
      price: 59.0,
      quantity: 1,
      image: "/images/speaker.png",
    },
  ];

  const subTotal = products.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const vat = subTotal * 0.2;
  const total = subTotal + vat;

  return (
    <>
    {/* Overlay */}
    <div
      className={`fixed inset-0 bg-black bg-opacity-50 z-[200] transition-opacity ${
        isOpen ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
      onClick={toggleCart} // Clicking the overlay will close the cart
    ></div>
    <div
      className={`fixed top-0 right-0 w-80 bg-blue-50 dark:bg-custom-gray-800 dark:text-blue-100 shadow-lg h-full transition-transform transform z-[450] ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="flex justify-between items-center p-4 border-b dark:border-none">
        <h2 className="text-xl font-semibold hover:text-white">My Cart</h2>
        <button onClick={toggleCart}>
          <FaTimes size={20} className="text-gray-600 dark:text-blue-100 dark:hover:text-white hover:text-blue-600" />
        </button>
      </div>
      <div className="p-4 space-y-12">
        {products.map((product) => (
          <div key={product.id} className="flex items-center space-x-4 cursor-pointer">
            <Image
              src={product.image}
              alt={product.name}
              width={50}
              height={50}
              unoptimized={true}
              className="rounded"
            />
            <div className="flex-1">
              <h3 className="text-gray-800 dark:text-white">{product.name}</h3>
              <p className="text-md text-gray-500 dark:text-blue-200">
                ${product.price.toFixed(2)} x {product.quantity}
              </p>
            </div>
            <button className="text-red-500 hover:text-red-700 dark:hover:text-red-300 text-4xl">×</button>
          </div>
        ))}
      </div>
      <div className="p-4 border-t dark:border-blue-100 space-y-2">
        <div className="flex justify-between">
          <span>Sub-Total :</span>
          <span>${subTotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>VAT (20%) :</span>
          <span>${vat.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-semibold">
          <span>Total :</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mt-4">
          <Link href="/cart" className="">
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            View Cart
          </button>
          </Link>
          <button className="bg-gray-800 dark:bg-custom-gray-600 text-white px-4 py-2 rounded hover:bg-gray-900 dark:hover:bg-custom-gray-800">
            Checkout
          </button>
        </div>
      </div>
    </div>
    </>
  );
}
