"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
// import {
//   FaFacebookF,
//   FaTwitter,
//   FaInstagram,
//   FaLinkedinIn,
// } from "react-icons/fa";

export default function ProfileHeader({
  bannerImage = "",
  profileImage = "",
  title = "",
  subtitle = "",
  aboutTitle = "",
  aboutDescription = "",
  socialLinks = [],
  className = ""
}) {
  return (
    <div className="dosis relative bg-gray-50 dark:bg-custom-gray-600">
      {/* Banner Section */}
      <div className={`relative bg-black ${className ? className : "h-[300px]"}`}>
        {/* Background Image */}
        <Image
          src={bannerImage}
          alt="Seller Banner"
          fill
          unoptimized={true}
          className="object-cover opacity-30"
        />
        {/* Overlay Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          {profileImage && <div className="w-24 h-24 bg-white dark:bg-custom-gray-800 rounded-full p-2">
            <Image
              src={profileImage}
              alt="Seller Logo"
              width={100}
              height={100}
              unoptimized={true}
              className="rounded-full"
            />
          </div>}
          <h1 className="mt-1 text-2xl font-semibold dark:text-white">
            {title}
          </h1>
          <p className="text-sm dark:text-blue-200">{subtitle}</p>
        </div>

        {/* Social Icons */}
        <div className="absolute top-4 right-4 flex space-x-3">
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <Link
              key={label}
              href={href}
              className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black dark:hover:bg-blue-200 hover:bg-gray-200"
              aria-label={label}
            >
              <Icon />
            </Link>
          ))}
        </div>
      </div>

      {/* About Section */}
      <div className="p-6 bg-white dark:bg-custom-gray-800 dark:text-blue-100">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-blue-100 mb-4">
          {aboutTitle}
        </h2>
        <p className="text-gray-600 dark:text-blue-100">{aboutDescription}</p>
      </div>
    </div>
  );
}
