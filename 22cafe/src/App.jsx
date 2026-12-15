import { useState } from "react";

import "./App.css";
import Coffee from "./com/Coffee";

function App() {
  const products = [
    { id: 1, name: "아메리카노", category: "커피" },
    { id: 2, name: "카페라떼", category: "커피" },
    { id: 3, name: "초코케이크", category: "디저트" },
    { id: 4, name: "치즈케이크", category: "디저트" },
  ];

  return (
    <>
      <Coffee menus={products} />
    </>
  );
}

export default App;
