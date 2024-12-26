"use client";

import Link from "next/link";
import Image from "next/image";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn, 
  FaPaperPlane 
} from "react-icons/fa";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css"; // Ensure AOS styles are imported
import { infoCards } from "../../data";
import InfoCard from "@/components/frontend/InfoCard";
import { useSession } from "next-auth/react";

export default function Footer() {
  const { status } = useSession();

  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <footer className="dosis bg-white dark:bg-custom-gray-800 text-md">
      {/* Info Cards */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 py-20"
        data-aos="zoom-in"
        data-aos-duration="1000"
      >
        {infoCards.map((card, index) => (
          <InfoCard
            key={index}
            icon={card.icon}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>

      {/* Top Banner */}
      <div
        className="bg-gray-700 dark:bg-blue-900 text-white py-3 text-center text-md"
        data-aos="zoom-in"
        data-aos-duration="2000"
      >
        <span>Win a contest! Get this limited-edition </span>
        <Link href="/" className="underline text-blue-400 hover:text-white">
          View Detail
        </Link>
      </div>

      {/* Footer Content */}
      <div
        className="px-4 py-12 grid grid-cols-1 md:grid-cols-5 gap-6 text-gray-600 dark:text-blue-100 dark:bg-custom-gray-600"
        data-aos="zoom-in"
        data-aos-duration="2000"
      >
        {/* Logo & Contact */}
        <div className="md:col-span-2">
          <div className="flex items-center space-x-2">
            <Image
              src="/oh-real-log.png"
              alt="OH E - Mart Logo"
              width={40}
              height={40}
              className="object-contain"
            />
            <h2 className="text-xl font-bold">OH E - Mart</h2>
          </div>
          <p className="mt-4">Lagos, Nigeria.</p>
          <p className="mt-2">
            <strong>Call Us:</strong> +234 80 6294 8801
          </p>
          <p className="mt-1">
            <strong>Email:</strong> hameedoluwaseun@gmail.com
          </p>
          <div className="flex space-x-4 mt-4">
            {[
              { href: "/facebook", Icon: FaFacebookF },
              { href: "/twitter", Icon: FaTwitter },
              { href: "/instagram", Icon: FaInstagram },
              { href: "/linkedin", Icon: FaLinkedinIn },
            ].map(({ href, Icon }, index) => (
              <Link
                key={index}
                href={href}
                className="text-gray-500 hover:text-blue-500 dark:hover:text-white"
              >
                <Icon />
              </Link>
            ))}
          </div>
        </div>

        {/* Information Links */}
        <FooterLinks
          title="Information"
          links={[
            { href: "/about-us", label: "About us" },
            { href: "/faq", label: "FAQ" },
            { href: "/contact", label: "Contact us" },
          ]}
        />

        {/* Account Links */}
        <FooterLinks
          title="Account"
          links={[
            ...(status !== "unauthenticated" 
              ? [{ href: "/register", label: "My Account" }] 
              : []),
            { href: "/customer/wishlist", label: "Wish List" },
          ]}
        />

        {/* Newsletter Section */}
        <div>
          <h3 className="text-lg font-semibold">Newsletter</h3>
          <p className="mt-4 text-sm">
            Get instant updates about our new products and special promos!
          </p>
          <form className="flex items-center mt-4">
            <input
              type="email"
              placeholder="Enter your email here..."
              className="flex-grow border dark:bg-custom-gray-800 dark:text-blue-100 border-gray-300 p-2 rounded-l-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-500 text-white p-2 rounded-r-md hover:bg-blue-600"
            >
              <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="flex flex-col items-center justify-center bg-blue-50 dark:bg-custom-gray-800 py-4 text-center text-sm text-gray-500 dark:text-blue-100">
        <p className="text-center text-sm text-gray-500 dark:text-blue-100">
          Copyright © 2024
          <Link href="/" className="inline-flex items-center text-blue-500 dark:text-blue-100 hover:underline mx-1">
            <Image
              src="/oh-real-log.png"
              alt="OH E - Mart Logo"
              width={20} // Set the logo width
              height={20} // Set the logo height
              className="inline-block object-contain"
            />
            <span className="ml-2">OH E - Mart</span>
          </Link>
          . All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }) {
  return (
    <div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="mt-4 space-y-2">
        {links.map(({ href, label }, index) => (
          <li key={index}>
            <Link href={href} className="hover:text-gray-900 dark:hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
