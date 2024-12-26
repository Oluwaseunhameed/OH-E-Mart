export default function Card ({ title, value, icon, backgroundColor, iconBackgroundColor = "bg-transparent", isRevenueCard = false }) {
  return (
      <div
      className={`${
        isRevenueCard ? "p-6 rounded-lg text-center overflow-hidden" : "shadow-md p-6 rounded-lg flex items-center space-x-4"
      } ${backgroundColor} text-white`}
    >
      {isRevenueCard ? (
        <i className={`fas ${icon} text-2xl mb-2`}></i>
      ) : (
        <div className={`${iconBackgroundColor} rounded-full h-12 w-12 flex items-center justify-center`}>
          <i className={`fas ${icon} text-white text-2xl`}></i>
        </div>
      )}
      <div className={isRevenueCard ? "" : "ml-4"}>
        <h3 className={`text-lg font-semibold ${isRevenueCard ? "text-white" : "text-gray-500 dark:text-white"}`}>{title}</h3>
        <p className={`text-lg ${isRevenueCard ? "text-white" : "text-gray-500 dark:text-white"}`}>{value}</p>
      </div>
    </div>
  )
};