import "./App.css";
import { useState } from "react";

function App() {
  const [num, setNum] = useState(0);
  return (
    <>
      <h1>숫자 세기</h1>
      <h2>{num}</h2>
      <button onClick={() => setNum(num + 1)}>증가</button>
      <button onClick={() => setNum(num - 1)}>감소</button>
      <button onClick={() => setNum(0)}>초기화</button>
    </>
  );
}

export default App;
