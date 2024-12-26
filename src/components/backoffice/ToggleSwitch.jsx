const ToggleSwitch = ({ isOn, onToggle }) => {
  const handleToggle = () => {
    const newValue = !isOn; // Toggle the current state
    onToggle(newValue); // Pass the updated value to the parent
  };

  return (
    <div
      onClick={handleToggle}
      className={`cursor-pointer w-12 h-6 flex items-center rounded-full p-1 ${
        isOn ? "bg-blue-500" : "bg-gray-300"
      }`}
    >
      <div
        className={`h-5 w-5 rounded-full shadow-md transform duration-300 ${
          isOn ? "translate-x-6 bg-white" : "translate-x-0 bg-gray-500"
        }`}
      />
    </div>
  );
};

export default ToggleSwitch;
