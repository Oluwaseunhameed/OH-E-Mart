import { useState } from "react";

const MultiSelectDropdown = ({ options, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false); // Controls dropdown visibility
  const [selectedOptions, setSelectedOptions] = useState([]);

  // Toggle dropdown visibility
  const toggleDropdown = () => setIsOpen(!isOpen);

  // Handle option selection
  const handleOptionClick = (value) => {
    const updatedSelection = selectedOptions.includes(value)
      ? selectedOptions.filter((option) => option !== value) // Remove if already selected
      : [...selectedOptions, value]; // Add if not selected

    setSelectedOptions(updatedSelection);
    onChange(updatedSelection); // Pass selected values to parent
  };

  return (
    <div className="relative w-full">
      {/* Dropdown Trigger */}
      <div
        className="p-2 rounded-md bg-gray-100 dark:bg-custom-gray-800 text-gray-500 dark:text-white cursor-pointer"
        onClick={toggleDropdown}
      >
        {selectedOptions.length > 0
          ? selectedOptions.join(", ")
          : placeholder || "Select options"}
      </div>

      {/* Dropdown Options */}
      {isOpen && (
        <ul className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto bg-white dark:bg-custom-gray-800 rounded-md shadow-md">
          {options.map((option) => (
            <li
              key={option.value}
              className={`p-2 cursor-pointer dark:hover:bg-blue-400 ${
                selectedOptions.includes(option.value)
                  ? "bg-gray-200 dark:bg-gray-700 font-bold"
                  : ""
              }`}
              onClick={() => handleOptionClick(option.value)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MultiSelectDropdown;
