import { useState } from "react";

import "./App.css";
import Menu from "./com/Menu";
import Detail from "./com/Detail";
import { Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <>
      <header>
        <h2>카페</h2>
        <Link to="/" className="home">
          홈
        </Link>
      </header>
      {/* <div className="wrap">
        <Menu />
      </div>
      <Detail /> */}

      <Routes>
        <Route path="/" element={<Menu />}></Route>
        <Route path="/detail/:id" element={<Detail />}></Route>
      </Routes>
    </>
  );
}

export default App;
