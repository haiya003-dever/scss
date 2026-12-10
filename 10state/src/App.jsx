import { useState } from "react";
import "./App.css";
import Num from "./com/Num";
import Num2 from "./com/Num2";

function App() {
  const [num, setNum] = useState(0);
  return (
    <>
      <p>숫자: {num}</p>
      <button
        onClick={() => {
          setNum(num + 1);
        }}
      >
        클릭
      </button>
      <Num />
      <Num2 />
    </>
  );
}

export default App;
