import { useState } from "react";

import "./App.css";
import Hello from "./com/Hello";
function App() {
  const subject = ["react", "javascript", "html"];

  return (
    <>
      <Hello subject={subject} />
    </>
  );
}

export default App;
