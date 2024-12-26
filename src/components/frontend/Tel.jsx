import { FaPhoneAlt } from "react-icons/fa";
import { useScreenSize } from "../../context/ScreenSizeContext";

export default function Tel() {
  const { isLargeScreen } = useScreenSize();
  return (
    <div className={`flex items-center ${isLargeScreen && "border-1 border-x border-gray-300 dark:border-custom-gray-800"}`}>
      <div className={`flex items-center space-x-2 ${isLargeScreen ? "dark:bg-blue-800 bg-blue-900 text-white px-8 py-4" : "text-blue-600 dark:text-blue-100"}`}>
        <FaPhoneAlt className="text-lg" />
        <span className="text-sm md:text-lg font-medium">(+234) 80 6294 8801</span>
      </div>
    </div>
  )
}