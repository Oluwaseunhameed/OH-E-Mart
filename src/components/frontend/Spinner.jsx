export default function Spinner({size="16"}) {
  return (
    <div className="flex justify-center items-center">
      <div className={`animate-spin rounded-full border-t-4 border-blue-500 border-solid w-${size} h-${size}`}></div>
    </div>
  ) 
};