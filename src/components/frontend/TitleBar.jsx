export default function TitleBar({title = ""}) {
  return (
    <>
      <div className="flex items-center space-x-4 mb-6">
        <div className="w-1.5 h-8 bg-blue-900 dark:bg-blue-600 rounded"></div>
        <h2 className="text-2xl font-semibold">{title}</h2>
      </div>
    </>
  )
}