import { formatKey } from "@/lib/utils";

const ColorSizeCheckboxes = ({ colorSize, setSelectedColor, setSelectedSize }) => {
  if (!colorSize || (Object.keys(colorSize).length === 0 && colorSize.constructor === Object)) {
    // Do not render if colorSize is null, undefined, or an empty object
    return null;
  }

  const { colors, sizes } = colorSize;

  return (
    <div className="py-4 rounded-md">
      {/* Render Colors Section if colors exist */}
      {colors && colors.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Available Colors</h3>
          <div className="flex flex-wrap gap-2">
            {colors.map((color, index) => (
              <label
                key={index}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  value={color}
                  onClick={() => setSelectedColor(color)}
                  className="hidden peer"
                />
                <span
                  className={`block w-6 h-6 rounded-full border border-gray-300 peer-checked:ring-2 peer-checked:ring-offset-2`}
                  style={{ backgroundColor: color.toLowerCase() }}
                ></span>
                {/* <span className="text-sm">{color}</span> */}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Render Sizes Section if sizes exist */}
      {sizes && Object.keys(sizes).length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4">Available Sizes</h3>
          {Object.entries(sizes).map(([sizeCategory, sizeValues], index) => (
            <div key={index} className="mb-4">
              <h4 className="text-md font-medium mb-2">
                {formatKey(sizeCategory)} Sizes
              </h4>
              <div className="flex flex-wrap gap-2">
                {sizeValues.map((size, idx) => (
                  <label
                    key={idx}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      onClick={() => setSelectedSize(size)}
                      type="checkbox"
                      value={size}
                      className="hidden peer"
                    />
                    <span className="block px-3 py-1 border border-gray-300 rounded-md peer-checked:bg-blue-500 peer-checked:text-white">
                      {size}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ColorSizeCheckboxes;
