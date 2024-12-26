import Image from 'next/image';
import { FaInfoCircle } from 'react-icons/fa';

const CustomCard = ({ image, title, orderNumber, variation, status, date }) => {
  const statusClass =
    status.toLowerCase() === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700';

  return (
    <div className="flex items-start justify-between p-4 border border-gray-200 dark:border-none dark:text-blue-100 rounded-lg shadow-sm bg-white dark:bg-custom-gray-600">
      <div className="flex space-x-4">
        <Image
          src={image}
          alt={title || 'Image'}
          width={80} // Adjust this value to match the actual dimensions
          height={80} // Adjust this value to match the actual dimensions
          unoptimized={true}
          className="w-20 h-20 object-cover rounded-md border border-gray-300"
        />
        <div>
          <h3 className="text-lg font-medium">{title}</h3>
          <p className="text-sm text-gray-500 dark:text-blue-100">Order {orderNumber}</p>
          {variation && <p className="text-sm text-gray-500 dark:text-blue-100">Variation: {variation}</p>}
          <p className="text-sm text-gray-500 dark:text-blue-100">On {date}</p>
        </div>
      </div>
      <div className="text-right">
        <span className={`px-3 py-1 text-xs font-semibold rounded ${statusClass}`}>{status.toUpperCase()}</span>
        <button className="mt-2 text-blue-500 text-sm font-medium flex items-center">
          SEE DETAILS
          <FaInfoCircle className="ml-1" />
        </button>
      </div>
    </div>
  );
};

export default CustomCard;
