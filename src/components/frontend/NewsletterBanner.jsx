import Image from "next/image";
import { FiMail } from "react-icons/fi";

const NewsletterBanner = () => {
  return (
    <section data-aos="zoom-in" className="plus_jakarta_sans bg-blue-900 text-white py-10 mt-16 px-4 md:px-20 rounded-2xl relative overflow-hidden mx-4">
      {/* Layered Background */}
      <div
        className="absolute inset-0 z-0 bg-blue-900/90 bg-[url('/images/newsletter-bg.png')] bg-cover bg-center bg-blend-overlay"
      />
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between h-full gap-4">
    {/* Left Content */}
    <div className="flex-1 text-center md:text-left flex flex-col justify-center leading-10">
      <h1 className="text-3xl md:text-6xl font-bold mb-4">
        Don’t Miss Out on Christmas Deals
      </h1>
      <p className="text-lg mb-6 md:text-2xl">Sign up for the update newsletter</p>
      {/* Email Subscription Form */}
      <div className="flex items-center justify-center md:justify-start bg-white rounded-lg p-2 max-w-md leading-6">
        <FiMail className="text-custom-gray-600 text-2xl ml-3" />
        <input
          type="email"
          placeholder="Your email address..."
          className="flex-1 bg-transparent text-custom-gray-600 outline-none p-2"
        />
        <button className="bg-blue-900 text-white font-medium px-6 py-2 rounded-lg hover:bg-blue-600 transition">
          Subscribe
        </button>
      </div>
    </div>
    {/* Right Image */}
    <div className="flex-1 flex justify-center md:justify-end">
      <Image
        src="/images/basket2.png"
        alt="Basket of groceries"
        width={500} // Set width to half of the viewport
        height={350} // Restrict height to 350px
        className="rounded-lg object-contain w-full h-auto" // Ensures it occupies half the viewport width
      />
    </div>
  </div>
    </section>

  );
};

export default NewsletterBanner;
