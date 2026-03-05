import { useState } from "react";
import car from "../assets/car.png";

export default function MoveObj() {
  const [left, setLeft] = useState(0);

  const startMoving = () => {
    setInterval(() => {
      setLeft((prev) => prev + 10);
    }, 200);
  };

  return (
    <div>
      <img
        src={car}
        style={{
          height: "100px",
          width: "100px",
          position: "absolute",
          left: `${left + 80}px`,
          top: "50px",
        }}
      />

      <div style={{ marginTop: "300px" }}>
        <button onClick={startMoving}>Move</button>
      </div>
    </div>
  );
}
