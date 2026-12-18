import { useState } from "react";

import "./App.css";
import Find from "./com/Find";

function App() {
  const students = [
    { name: "html", num: "25" },
    { name: "css", num: "30" },
    { name: "react", num: "35" },
    { name: "react", num: "40" },
  ];

  // const result = students.find((item) => {
  //   return item.name == "react";
  // });

  const result = students.filter((item) => {
    return item.name == "react";
  });

  return (
    <>
      {result.map((it) => {
        return (
          <p>
            {it.name}:{it.num}
          </p>
        );
      })}
      <Find />
    </>
  );
}

export default App;
