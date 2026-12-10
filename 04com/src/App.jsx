import { useState } from "react";
import "./App.css";
import Header from "./com/Header";
import Main from "./com/Main";
// import Header from "./com/Header";

// function Header() {
//   return <h1>쇼핑몰</h1>;
// }

// function Main() {
//   return <p>상품소개</p>;
// }

function App() {
  return (
    <>
      <Header />
      <Main />
      <img
        src="https://plus.unsplash.com/premium_photo-1670493556860-13e006e6faa4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D8"
        alt="겨울이미지"
      />
      <img src="img/bg.png" alt="" />
    </>
  );
}

export default App;
