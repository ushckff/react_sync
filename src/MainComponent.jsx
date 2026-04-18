import React, { useState } from "react";
import ColorSelector from "./ColorSelector";
import PreviewBox from "./PreviewBox";

const MainComponent = () => {
  const [color, setColor] = useState();

  return (
    <div>
      <ColorSelector color={color} onChangeColor={setColor} />
      <PreviewBox color={color} />
    </div>
  );
};

export default MainComponent;
