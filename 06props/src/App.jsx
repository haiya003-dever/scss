import { useState } from "react";
import "./App.css";
import Main from "./com/Main";
import Profile from "./com/Profile";

function App() {
  return (
    <>
      <Main title="리액트" page={300} />
      <h2>자기소개</h2>
      <Profile name="mbc" location="화곡역" phone="010 - 1234 - 5678"></Profile>
    </>
  );
}

export default App;
