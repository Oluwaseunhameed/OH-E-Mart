import Link from "next/link";
import { FaCalendarAlt, FaUser } from "react-icons/fa";
import { convertIsoDateToNormal } from "@/lib/utils";
import Image from "next/image";

export default function BlogCard({ slug, imageUrl, title, author, createdAt, description }) {
  return (
    <div className="">
      <div className="bg-white dark:bg-custom-gray-600 shadow-md dark:shadow-blue-900 rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300 h-full flex flex-col">
        <Image 
          src={imageUrl} 
          alt={title} 
          width={500} // Replace with actual width
          height={208} // Replace with actual height
          priority
          unoptimized={true}
          className="w-full h-52 object-cover" 
        />
        <div className="p-5 flex flex-col justify-between flex-1">
          <div>
            <h3 className="font-semibold text-lg dark:text-blue-50 mb-2">{title}</h3>
            <div className="flex items-center text-sm text-gray-500 dark:text-blue-50 mb-4">
              <FaUser className="mr-1" /> {author.name} /{" "}
              <FaCalendarAlt className="ml-3 mr-1" /> {convertIsoDateToNormal(createdAt)}
            </div>
            <p className="text-gray-600 text-sm mb-4 dark:text-blue-100">{description}</p>
          </div>
          <Link
            href={`/blog/${slug}`}
            passHref
            className="mt-auto inline-block bg-blue-600 text-white text-center py-2 px-4 rounded hover:bg-blue-700 transition-colors duration-300"
          >
            Read more
          </Link>
        </div>
      </div>
    </div>
  );
}
