export default function HalfCircle({ top = "-3rem", right = "-2rem", bgColor = "bg-red-300" }) {
  return (
    <div
      className={`absolute ${top} ${right} w-[10rem] h-[10rem] ${bgColor} z-10 rounded-full`}
    />
  );
}
