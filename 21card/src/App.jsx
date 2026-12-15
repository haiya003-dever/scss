import { useState } from "react";
import Card from "./com/Card";
import "./App.css";

function App() {
  const data = [
    { title: "card1", content: "카드 1 내용" },
    { title: "card2", content: "카드 2 내용" },
    { title: "card3", content: "카드 3 내용" },
  ];
  return (
    <ul>
      <Card card={data} />
    </ul>
  );
}

export default App;
