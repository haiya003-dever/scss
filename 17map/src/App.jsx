import { useState } from "react";
import Btn from "./com/Btn";
import "./App.css";

function App() {
  const data1 = [1, 2, 3];

  return (
    <>
      {data1.map((data, i) => {
        return (
          <p>
            {i}-{data}
          </p>
        );
      })}

      <Btn />
    </>
  );
}

export default App;
