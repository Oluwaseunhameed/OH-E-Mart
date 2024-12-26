export default function ActionButton({ label, icon, color, onClick, ...others }) {
  const IconComponent = icon;

  return (
    <button
      className={`flex items-center gap-2 px-4 py-2 rounded-md shadow-md ${color} hover:opacity-80 transition duration-200 ${others.className}`}
      onClick={onClick}
    >
      {IconComponent && <IconComponent />}
      <span>{label}</span>
    </button>
  );
}
