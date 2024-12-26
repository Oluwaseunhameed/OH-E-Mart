// components/TopBar.js
import Link from 'next/link';

const TitleBarNav = ({ title="", url="" }) => {
  return (
    <div className="dosis flex justify-between items-center px-4 py-2 bg-white dark:bg-custom-gray-800 dark:text-blue-100 py-8">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-700 dark:text-blue-100">{title ? title : "Top Vendors"}</h1>
      <div className="flex items-center gap-4 text-gray-700 dark:text-blue-100">
        <p className="text-gray-700 dark:text-blue-100 font-semibold px-4"><Link href={url ? url : "/"} className="dark:hover:text-white hover:text-blue-600 hover:underline">View All</Link></p>
        {/* <button onClick={onPrev} className="p-2 rounded-full dark: bg-gray-100 hover:bg-gray-200 dark:bg-blue-900 dark:hover:bg-custom-gray-600">
          <FaArrowLeft size={20} />
        </button>
        <button onClick={onNext} className="p-2 rounded-full dark: bg-gray-100 hover:bg-gray-200 dark:bg-blue-900 dark:hover:bg-custom-gray-600">
          <FaArrowRight size={20} />
        </button> */}
      </div>
    </div>
  );
};

export default TitleBarNav;
