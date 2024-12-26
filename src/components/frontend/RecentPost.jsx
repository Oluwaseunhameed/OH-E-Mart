import Image from "next/image";
import Link from "next/link";
import { FiCalendar } from "react-icons/fi";

export default function RecentPost({ title, slug = "", date, image }) {
  return (
    <div className="flex items-center space-x-4 py-4 last:mb-0">
      <div className="relative w-16 h-16 min-w-[64px] min-h-[64px]">
        <Link href={slug ? `/blog/${slug}` : "/"}>
          <Image 
            src={image} 
            alt={title} 
            fill
            className="rounded-md object-cover" 
            unoptimized 
          />
        </Link>
      </div>
      <div className="flex-1"> {/* Ensures the text takes up remaining space */}
        <h4 className="text-md font-semibold text-gray-800 dark:text-blue-100">
          <Link 
            href={slug ? `/blog/${slug}` : "/"} 
            className="hover:text-blue-400 hover:underline"
          >
            {title}
          </Link>
        </h4>
        <span className="flex items-center space-x-2 text-sm text-gray-500 dark:text-blue-200 cursor-pointer">
          <FiCalendar className="text-blue-400" />
          <span>{date}</span>
        </span>
      </div>
    </div>
  )
}
