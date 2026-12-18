import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./com/Home";
import Detail from "./com/Detail";

function App() {
  return (
    <>
      <ul>
        <li>
          <Link to="/">홈</Link>
        </li>
        <li>
          <Link to="/product/1">상품1</Link>
        </li>
        <li>
          <Link to="/product/2">상품2</Link>
        </li>
      </ul>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<Detail />} />
      </Routes>
    </>
  );
}

export default App;
