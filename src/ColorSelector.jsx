import React from "react";

const ColorSelector = ({ color, onChangeColor }) => {
  const colors = [
    "yellow",
    "black",
    "green",
    "blue",
    "violet",
    "red",
    "orange",
  ];
  return (
    <div>
      <select value={color} onChange={(e) => onChangeColor(e.target.value)}>
        {colors.map((color) => (
          <option value={color} key={color}>
            {color}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ColorSelector;
