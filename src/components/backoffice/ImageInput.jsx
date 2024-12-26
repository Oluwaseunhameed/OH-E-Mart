"use client";

import { UploadDropzone } from "@/lib/uploadthing";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";
import Image from "next/image";

// Helper function to validate URL
const isValidUrl = (url) => {
  try {
    const parsedUrl = new URL(url);  // Attempt to create a URL object, this will throw an error if invalid
    return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:"; // Ensure it's a valid absolute URL
  } catch (e) {
    return false;
  }
};

export default function ImageInput({ setImageUrls, imageUrls, endpoint }) {
  const [imagesUploaded, setImagesUploaded] = useState([]);

  useEffect(() => {
    // If imageUrls is a string, convert it to an array
    if (typeof imageUrls === "string") {
      if (isValidUrl(imageUrls)) {
        setImagesUploaded([imageUrls]);
      } else {
        toast.error("Invalid image URL");
      }
    } else if (Array.isArray(imageUrls)) {
      const validUrls = imageUrls.filter(isValidUrl);
      if (validUrls.length === 0) {
        toast.error("No valid image URLs");
      }
      setImagesUploaded(validUrls);
    }
  }, [imageUrls]);

  const handleRemoveImage = (url) => {
    setImagesUploaded((prev) => prev.filter((image) => image !== url));
    setImageUrls((prev) => {
      if (Array.isArray(prev)) {
        return prev.filter((image) => image !== url);
      }
      return ""; // Clear imageUrls if only one image was uploaded
    });
    toast("Image removed", { icon: "ℹ️" });
  };

  return (
    <main className="flex flex-col items-center justify-between px-20 py-10 border dark:border-blue-900 rounded-md">
      {imagesUploaded.length > 0 ? (
        <div className="flex flex-wrap gap-4">
          {imagesUploaded.map((url, index) => (
            <div key={index} className="relative">
              {isValidUrl(url) ? (
                <Image
                  src={url}
                  alt={`Image Preview ${index + 1}`}
                  width={150}
                  height={150}
                  unoptimized={true}
                  className="rounded-md shadow-lg object-fit"
                />
              ) : (
                <div className="w-[150px] h-[150px] bg-gray-300 flex items-center justify-center text-white">
                  Invalid Image URL
                </div>
              )}
              <button type="button"
                onClick={() => handleRemoveImage(url)}
                className="absolute top-2 right-2 text-white bg-red-500 rounded-full w-8 h-8 flex items-center justify-center shadow-md hover:bg-red-600"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative cursor-pointer">
          <UploadDropzone
            endpoint={endpoint}
            multiple={true}
            onClientUploadComplete={(res) => {
              console.log("Upload response:", res); // Log the response to check the URLs
              if (res && res.length > 0) {
                const urls = res.map((file) => file.url).filter(isValidUrl);  // Ensure valid URLs
                console.log("URLs after upload:", urls); // Log the URLs to verify
                if (urls.length > 0) {
                  setImagesUploaded(urls);
                  setImageUrls(urls.length === 1 ? urls[0] : urls); // Pass either a single URL or an array of URLs
                  toast.success("Image Upload complete");
                } else {
                  toast.error("No valid image URLs from the upload");
                }
              } else {
                toast.error("No file was uploaded");
              }
            }}
            onUploadError={() => {
              toast.error("Image Upload Failed, Try Again");
            }}
          />
        </div>
      )}
    </main>
  );
}
