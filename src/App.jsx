import { useState } from "react";

function App() {
  const [size, setSize] = useState("small");
  const [color, setColor] = useState("black");

  const clickSize = () => {
    setSize((prev) => {
      if (prev == "small") return "medium";
      else if (prev == "medium") return "large";
      else return "small";
    });
  };
  const clickColor = () => {
    setColor((prev) => {
      if (prev == "black") return "red";
      else if (prev == "red") return "pink";
      else if (prev == "pink") return "yellow";
      else return "black";
    });
  };
  const sizeObj = {
    small: "10px",
    medium: "50px",
    large: "100px",
  };
  return (
    <>
      <div style={{ width: sizeObj[size], height: sizeObj[size], backgroundColor: color }}></div>
      <button onClick={clickSize}>{size}</button>
      <button onClick={clickColor}>{color}</button>
    </>
  );
}

export default App;
