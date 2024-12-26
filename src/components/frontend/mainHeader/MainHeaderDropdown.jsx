export default function Dropdown ({ isOpen, toggleDropdown, items, dropdownRef }) {
  return (
  <div
    ref={dropdownRef}
    className="plus_jakarta_sans relative"
    aria-expanded={isOpen}
    aria-haspopup="true"
  >
    <div
      onClick={toggleDropdown}
      className="flex items-center py-2 px-4 bg-blue-100 w-auto border-r border-gray-300 cursor-pointer"
    >
      <span className="text-gray-800 text-md">Categories</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4 ml-1 text-gray-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </div>

    {isOpen && (
      <ul className="absolute bg-blue-50 border shadow-md rounded-md mt-2 py-2 z-10">
        {items.map((item, index) => (
          <li
            key={index}
            className="text-gray-800 cursor-pointer hover:bg-blue-100 px-4 py-2"
            role="menuitem"
          >
            {item}
          </li>
        ))}
      </ul>
    )}
  </div>
  )
};