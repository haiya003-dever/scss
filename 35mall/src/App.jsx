import "bootstrap/dist/css/bootstrap.min.css";
import React, { useRef, useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { Routes, Route, Link } from "react-router-dom";
import All from "./com/All";
import Top from "./com/Top";
import Bottom from "./com/Bottom";
import Best from "./com/Best";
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
      <Navbar data-bs-theme="dark">
        <Container>
          <Navbar.Brand as={Link} to="/">
            NUANCE
          </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/top">
              TOP
            </Nav.Link>
            <Nav.Link as={Link} to="/bottom">
              BOTTOM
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
      <footer>
        <ul className="link">
          <li>
            <Link to="#">Company Info</Link>
          </li>
          <li>
            <Link to="#">Legal</Link>
          </li>
          <li>
            <Link to="#">FAQ</Link>
          </li>
          <li>
            <Link to="#">Instagram</Link>
          </li>
        </ul>
        <ul className="information">
          <li>상호: 주식회사 뉘앙스</li>
          <li>대표자(성명): 강은정</li>
          <li>사업자등록번호: 710-81-01916 </li>
          <li>통신판매업신고번호: 2020-서울용산-0682</li>
        </ul>
        <ul className="contact">
          <li>Customer Service: 02-6952-4578</li>
          <li> Mon — Fri 10:00 — 17:00 </li>
          <li>Closed on Weekends and Holidays</li>
        </ul>
        <ul className="address">
          <li>
            주소: 서울특별시 용산구 한남대로28가길 28, 제1,2층 제4호(한남동)
          </li>
          <li>nuanceofficial@gmail.com</li>
        </ul>
      </footer>
    </>
  );
}

export default App;
