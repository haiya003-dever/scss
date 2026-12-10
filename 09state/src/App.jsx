import "./App.css";
import Sub from "./com/Sub.jsx";
import { useState } from "react";
import Sub2 from "./com/Sub2.jsx";
function App() {
  const [name, setName] = useState("리액트");
  return (
    <>
      <p>안녕하세요. {name ? "리액트" : "mbc"}입니다</p>
      <button
        onClick={() => {
          setName(!name);
        }}
      >
        클릭
      </button>
      <Sub></Sub>
      <Sub2 />
    </>
  );
}

export default App;
