import Image from "next/image";
import Link from "next/link";
import { useScreenSize } from "../../context/ScreenSizeContext";

export default function Logo() {
  const { isSmallScreen } = useScreenSize(); // Removed isMediumScreen and isLargeScreen
  return (
    <div className="flex items-center space-x-2 sm:mb-0">
      <Link href="/" className="flex items-center space-x-2">
        <div className="flex-shrink-0">
          <Image
            src="/oh-real-log.png" // Replace with your logo file path
            alt="OH E - Mart Logo"
            className=""
            width={`${isSmallScreen ? 30 : 50}`}
            height={`${isSmallScreen ? 50 : 50}`}
          />
        </div>
        <span className={`dosis text-blue-800 ${isSmallScreen ? "text-xl" : "text-2xl"} font-semibold dark:text-blue-100`}>
          E - Mart
        </span>
      </Link>
    </div>
  );
}
