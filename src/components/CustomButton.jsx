const CustomButton = ({
  children,
  className = '',
  onClick,
  type = 'button',
  variant = 'primary', // default to primary variant
  ...props
}) => {
  // Styling based on variant
  const baseStyle = 'py-2 px-4 rounded-lg font-medium focus:outline-none focus:ring-2';
  const variantStyles = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-500',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-300',
    danger: 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500',
    text: 'text-blue-500 hover:underline', // for simple text buttons
  };

  const combinedStyles = `${baseStyle} ${variantStyles[variant] || ''} ${className}`;

  return (
    <button type={type} className={combinedStyles} onClick={onClick} {...props}>
      {children}
    </button>
  );
};

export default CustomButton;
