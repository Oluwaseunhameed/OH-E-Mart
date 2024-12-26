import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function PromoCard() {
  return (
    <div className="plus_jakarta_sans flex flex-col md:flex-row justify-between items-center gap-8 pt-20 pb-8 bg-white dark:bg-custom-gray-800 px-4">
      {/* First Card */}
      <div
        className="text-white rounded-xl p-6 flex flex-col items-center md:flex-row w-full md:w-1/2 space-y-4 md:space-y-0 md:space-x-4 backdrop-blur-3xl"
        data-aos="zoom-in"
        data-aos-duration="600"
        style={{
          backgroundImage: 'url("/images/bg2.jpg")',
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(29, 106, 238, 0.9)",
        }}
      >
        {/* Left Image */}
        <div className="w-2/3 md:w-1/3 relative h-[200px]">
          <Image
            src="/images/speaker.png" // Replace with your image link
            alt="Vegetables Basket"
            fill
            className="rounded-xl object-cover"
          />
        </div>
        <div className="flex-1 text-center md:text-left px-4">
          <h2 className="text-3xl font-bold">₦1,000 off your first order</h2>
          <p className="text-md mt-1">
            Delivery in <span className="font-semibold">few hours</span>
          </p>
          <div className="mt-4 flex justify-center md:justify-start">
            <Link href="/products">
              <button className="flex items-center gap-2 bg-white text-blue-600 py-2 px-4 rounded-lg shadow-lg hover:bg-blue-900 hover:text-white">
                Shop Now <FiArrowRight />
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Second Card */}
      <div
        className="text-white rounded-xl p-6 flex flex-col items-center md:flex-row w-full md:w-1/2 space-y-4 md:space-y-0 md:space-x-4"
        data-aos="zoom-in"
        data-aos-duration="800"
        style={{
          backgroundImage: 'url("/images/bg2.jpg")',
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(29, 106, 238, 0.9)",
        }}
      >
        {/* Left Image */}
        <div className="w-2/3 md:w-1/3 relative h-[200px]">
          <Image
            src="/images/clothing.png" // Replace with your image link
            alt="Fresh Fish"
            fill
            className="rounded-xl object-cover"
          />
        </div>
        {/* Content */}
        <div className="flex-1 text-center md:text-left px-4">
          <h2 className="text-3xl font-bold">₦1,000 off your first order</h2>
          <p className="text-md mt-1">
            Delivery in <span className="font-semibold">few hours</span>
          </p>
          <div className="mt-4 flex justify-center md:justify-start">
            <Link href="/products">
              <button className="flex items-center gap-2 bg-white text-blue-600 py-2 px-4 rounded-lg shadow-lg hover:bg-blue-900 hover:text-white">
                Shop Now <FiArrowRight />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
