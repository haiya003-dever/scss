import "bootstrap/dist/css/bootstrap.min.css";
import React, { useRef, useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { Routes, Route, Link } from "react-router-dom";
import All from "./com/All";
import Top from "./com/Top";
import Bottom from "./com/Bottom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/scrollbar";
import { Scrollbar, Mousewheel } from "swiper/modules";
import "./App.css";
import Detail from "./com/Detail";
import data from "./data";

function App() {
  const [search, setSearch] = useState("");

  const result = data.filter((item) => {
    return (
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.includes(search) ||
      item.type.includes(search)
    );
  });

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

      <Swiper
        scrollbar={{
          hide: true,
        }}
        modules={[Scrollbar, Mousewheel]}
        className="mySwiper"
        mousewheel={{
          releaseOnEdges: true,
        }}
      >
        <SwiperSlide>
          <img src="/img/visual.jpg"></img>
          <h2>LESS IS BOLD.</h2>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/visual1.jpg"></img>
          <h2>심플하지만 확실한 존재감.</h2>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/visual2.jpg"></img>
          <h2>감각적인 디테일로 완성하는 나만의 스타일.</h2>
        </SwiperSlide>
      </Swiper>
      <div className="search">
        <input
          value={search}
          placeholder="상품의 이름을 검색하세요"
          onChange={(e) => {
            return setSearch(e.target.value);
          }}
        ></input>
      </div>

      <div className="wrap1">
        <Routes>
          <Route path="/" element={<All items={result} />}></Route>
          <Route path="/top" element={<Top items={result} />}></Route>
          <Route path="/bottom" element={<Bottom items={result} />}></Route>
          <Route path="/detail/:id" element={<Detail />}></Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
