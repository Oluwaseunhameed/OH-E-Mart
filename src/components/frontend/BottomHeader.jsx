export default function BottomHeader( {children} ) {

  return (
    <div className="dosis bg-blue-50 dark:bg-custom-gray-600 border border-1 border-gray-300 dark:border-none bottom-header sticky top-0 z-[250]">
      <div className="px-4 flex justify-between items-center">
        {children}
      </div>
    </div>
  );
}
