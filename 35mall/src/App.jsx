import "bootstrap/dist/css/bootstrap.min.css";
import React, { useRef, useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { Routes, Route, Link } from "react-router-dom";
import All from "./com/All";
import Top from "./com/Top";
import Bottom from "./com/Bottom";

import "./App.css";
import Detail from "./com/Detail";
import data from "./data";

function App() {
  const [search, setSearch] = useState("");

  // const result = data.filter((item) => {
  //   return (
  //     item.title.toLowerCase().includes(search.toLowerCase()) ||
  //     item.category.includes(search) ||
  //     item.type.includes(search)
  //   );
  // });

  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand as={Link} to="/">
            POP:OFF
          </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/top">
              상의
            </Nav.Link>
            <Nav.Link as={Link} to="/bottom">
              하의
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      {/* <div className="search">
        <input
          value={search}
          placeholder="상품의 이름을 검색하세요"
          onChange={(e) => {
            return setSearch(e.target.value);
          }}
        ></input>
      </div> */}
      <div className="wrap1">
        <Routes>
          <Route path="/" element={<All />}></Route>

          <Route path="/top" element={<Top />}></Route>
          <Route path="/bottom" element={<Bottom />}></Route>
          <Route path="/detail/:id" element={<Detail />}></Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
