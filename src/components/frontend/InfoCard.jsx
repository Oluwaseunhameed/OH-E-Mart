
export default function InfoCard({ icon, title, description }) {
  return (
    <div className="flex flex-col items-center text-center border border-gray-200 dark:border-none dark:bg-custom-gray-600 p-4 rounded-lg bg-white shadow-sm">
      {/* Icon */}
      <div className="text-gray-600 dark:text-blue-100 text-4xl mb-4">{icon}</div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-800 dark:text-blue-100">{title}</h3>

      {/* Description */}
      <p className="text-md text-gray-500 dark:text-blue-100 mt-2">{description}</p>
    </div>
  );
}