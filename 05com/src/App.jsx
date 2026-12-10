import { useState } from "react";
import "./App.css";
import Header from "./com/Header.jsx";
import Menu from "./com/Menu.jsx";
import Event from "./com/Event.jsx";
import Footer from "./com/Footer.jsx";
function App() {
  return (
    <>
      <Header />
      <Menu />
      <Event />
      <Footer />
    </>
  );
}

export default App;
