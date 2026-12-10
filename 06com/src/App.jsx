import { useState } from "react";
import "./App.css";
import Header from "./com/Header";
import Container from "./com/Container";
import Menu from "./com/Menu";
import Footer from "./com/Footer";

function App() {
  return (
    <>
      <Header />
      <Container />
      <Menu />
      <Footer />
    </>
  );
}

export default App;
