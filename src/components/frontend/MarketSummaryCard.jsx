import { getData } from "@/lib/getData";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

// Generate a random color and a darker variant
function generateRandomColor() {
  const randomHex = () => Math.floor(Math.random() * 128 + 128).toString(16).padStart(2, "0");
  const r = randomHex();
  const g = randomHex();
  const b = randomHex();
  return {
    cardColor: `#${r}${g}${b}`,
    halfCircleColor: `#${Math.floor(parseInt(r, 16) * 0.7).toString(16).padStart(2, "0")}${Math.floor(
      parseInt(g, 16) * 0.7
    ).toString(16).padStart(2, "0")}${Math.floor(parseInt(b, 16) * 0.7).toString(16).padStart(2, "0")}`,
  };
}

const MarketSummaryCard = async ({ numberOfMarkets = 4 }) => {
  let markets = [];

  try {
    const apiUrl = `markets`;
    const response = await getData(apiUrl);
    markets = response?.data || [];
  } catch (error) {
    console.error("Failed to fetch markets:", error.message);
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-4">
      {markets.length > 0 ? (
        markets.slice(0, numberOfMarkets).map((card, index) => {
          const { cardColor, halfCircleColor } = generateRandomColor();

          return (
            <div
              key={index}
              className="relative rounded-lg shadow-md p-6 flex items-center justify-between h-[180px] overflow-hidden"
              style={{ backgroundColor: cardColor }}
            >
              {/* HalfCircle */}
              <div
                className="absolute top-[-12rem] right-[-8rem] z-10 rounded-full w-[20rem] h-[20rem]"
                style={{ backgroundColor: halfCircleColor }}
              />
              {/* Content */}
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800 mb-4">{card.title}</h2>
                <Link
                  href={`/markets/${card.slug}`}
                  className="bg-blue-500 text-white text-sm flex items-center justify-center gap-2 px-4 py-2 rounded-lg hover:bg-blue-600"
                >
                  Shop Now <FiArrowRight />
                </Link>
              </div>
              {/* Market Logo */}
              <div className="ml-4 z-50">
                <Image
                  src={card.marketLogoUrl}
                  alt={card.title}
                  width={150}
                  height={150}
                  unoptimized={true}
                  className="rounded-lg"
                />
              </div>
            </div>
          );
        })
      ) : (
        <p className="text-gray-500 text-center w-full">No markets available at the moment.</p>
      )}
    </div>
  );
};

export default MarketSummaryCard;
