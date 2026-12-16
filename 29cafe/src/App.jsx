import Menu from "./com/Menu";
import "./App.css";
import data from "./data";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMugSaucer, faMugHot } from "@fortawesome/free-solid-svg-icons";
import { Routes, Route, Link } from "react-router-dom";
import Logo from "./com/Logo";
import Coffee from "./com/Coffee";
import Dessert from "./com/Dessert";

import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// console.log(data);
function App() {
  // const products = [
  //   { id: 1, name: "아메리카노", price: 3500, category: "커피" },
  //   { id: 2, name: "카페라떼", price: 5500, category: "커피" },
  //   { id: 3, name: "초코케이크", price: 2500, category: "디저트" },
  //   { id: 4, name: "치즈케이크", price: 3500, category: "디저트" },
  // ];

  const [list, setList] = useState("전체");
  const [search, setSearch] = useState("");

  let items = [];
  if (list == "전체") {
    items = data;
  } else {
    items = data.filter((pro) => {
      return pro.category == list;
    });
  }
  const result = items.filter((item) => {
    return item.name.includes(search);
  });
  return (
    <>
      <div>
        <ul>
          <li>
            <Link to="/">
              <FontAwesomeIcon icon={faMugHot} />
            </Link>
          </li>
          <li>
            <Link to="/coffee">커피</Link>
          </li>
          <li>
            <Link to="/dessert">디저트</Link>
          </li>
        </ul>

        <Routes>
          <Route path="/" element={<Logo item={data} />}></Route>
          <Route path="/coffee" element={<Coffee item={data} />}></Route>
          <Route path="/dessert" element={<Dessert item={data} />}></Route>
        </Routes>
        <div className="title">
          <h2>카페메뉴</h2>
          <FontAwesomeIcon icon={faMugSaucer} />
        </div>
        <div className="btn">
          <button
            onClick={() => {
              setList("전체");
            }}
          >
            전체
          </button>
          <button
            onClick={() => {
              setList("커피");
            }}
          >
            커피
          </button>
          <button
            onClick={() => {
              setList("디저트");
            }}
          >
            디저트
          </button>
        </div>
        <input
          value={search}
          placeholder="메뉴를 입력하세요"
          onChange={(e) => {
            return setSearch(e.target.value);
          }}
        ></input>
        {/* <div className="wrap">
          {result.map((item) => {
            return <Menu item={item} />;
          })}
        </div> */}
      </div>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {result.map((item) => {
          return (
            <SwiperSlide>
              <Menu item={item} />
            </SwiperSlide>
          );
        })}
      </Swiper>
    </>
  );
}

export default App;
