import React, { useState } from "react";

// Reusable Checkbox Component
const Checkbox = ({ label, checked, onChange, value, id }) => (
  <label htmlFor={id} className="flex items-center gap-2">
    <input
      id={id}
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e, value)}
      className="cursor-pointer"
    />
    {label}
  </label>
);

// Shoe Sizes Data
const shoeSizes = {
    men_US: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14],
    men_UK: [5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13],
    men_EU: [38, 38.5, 39, 40, 40.5, 41, 42, 42.5, 43, 44, 44.5, 45, 46, 46.5, 47, 48],
    men_JP: [24.5, 25, 25.5, 26, 26.5, 27, 27.5, 28, 28.5, 29],
    men_KR: [245, 250, 255, 260, 265, 270, 275, 280, 285, 290],
    men_CN: [245, 250, 255, 260, 265, 270, 275, 280],
    women_US: [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
    women_UK: [2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10],
    women_EU: [35, 35.5, 36, 36.5, 37, 37.5, 38, 38.5, 39, 39.5, 40, 41, 41.5, 42, 42.5, 43],
    women_JP: [22.5, 23, 23.5, 24, 24.5, 25, 25.5, 26],
    women_KR: [225, 230, 235, 240, 245, 250, 255, 260],
    women_CN: [225, 230, 235, 240, 245, 250, 255],
    children_US: [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7],
    children_UK: [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6],
    children_EU: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34],
    children_JP: [12, 13, 14, 15, 16, 17, 18, 19, 20],
    children_KR: [120, 130, 140, 150, 160, 170, 180, 190, 200],
    children_CN: [120, 130, 140, 150, 160, 170, 180, 190],
    others: ["S", "M", "L", "XL", "XXL"],
  };

// ColorSizeSelector Component
const ColorSizeSelector = ({ value, onChange }) => {
  const [selectedColors, setSelectedColors] = useState(value?.colors || []);
  const [selectedSizes, setSelectedSizes] = useState(value?.sizes || {});

  // Update Colors
  const handleColorChange = (e, color) => {
    const updatedColors = e.target.checked
      ? [...selectedColors, color]
      : selectedColors.filter((c) => c !== color);

    setSelectedColors(updatedColors);
    onChange({ colors: updatedColors, sizes: selectedSizes });
  };

  // Update Sizes
  const handleSizeChange = (category, size) => {
    const updatedSizes = { ...selectedSizes };
    updatedSizes[category] = updatedSizes[category]?.includes(size)
      ? updatedSizes[category].filter((s) => s !== size)
      : [...(updatedSizes[category] || []), size];

    setSelectedSizes(updatedSizes);
    onChange({ colors: selectedColors, sizes: updatedSizes });
  };

  return (
    <div>
      {/* Colors Section */}
      <section>
        <h4 className="text-lg font-medium">Select Colors</h4>
        <div className="flex gap-2 flex-wrap">
          {["Red", "Green", "Blue", "Black", "White"].map((color) => (
            <Checkbox
              key={color}
              label={color}
              checked={selectedColors.includes(color)}
              onChange={handleColorChange}
              value={color}
              id={`color-${color}`}
            />
          ))}
        </div>
      </section>

      {/* Sizes Section */}
      <section className="mt-4">
        <h4 className="text-lg font-medium">Select Sizes</h4>
        {Object.entries(shoeSizes).map(([category, sizes]) => (
          <div key={category} className="mb-4">
            <h5 className="text-md font-medium">{category.toUpperCase()}</h5>
            <div className="flex gap-2 flex-wrap">
              {sizes.map((size) => (
                <Checkbox
                  key={size}
                  label={size}
                  checked={selectedSizes[category]?.includes(size) || false}
                  onChange={() => handleSizeChange(category, size)}
                  value={size}
                  id={`size-${category}-${size}`}
                />
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default ColorSizeSelector;
