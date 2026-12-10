import "./App.css";
import { useState } from "react";
function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "dark" : "light"}>
      <h2>WEBSITE</h2>
      <button
        onClick={() => {
          setDark(!dark);
        }}
      >
        {dark ? "라이트" : "다크"}모드
      </button>
    </div>
  );
}

export default App;
