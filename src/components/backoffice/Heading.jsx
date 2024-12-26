export default function Heading ({ title, className = "", textColor = ""}) {
  return (
    <div className={`${className ? className : "px-6 py-8"}`}>
      <h2 className={`${textColor ? textColor : "text-gray-500"} dark:text-white text-xl font-bold`}>{title}</h2>
    </div>
  )
}