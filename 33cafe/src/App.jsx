import Menu from "./com/Menu";

import data from "./data";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMugSaucer,
  faMugHot,
  faCakeCandles,
} from "@fortawesome/free-solid-svg-icons";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Logo from "./com/Logo";
import Coffee from "./com/Coffee";
import Dessert from "./com/Dessert";
import Detail from "./com/Detail";
import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "./App.css";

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
  const location = useLocation();
  const isDetail = location.pathname.startsWith("/detail/");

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
      <header>
        <h1>
          <Link to="/">
            <img src="/img/logo1.png"></img>
          </Link>
        </h1>
        <ul className="gnb">
          <li>
            <Link to="/coffee">커피 </Link>
          </li>
          <li>
            <Link to="/dessert">디저트 </Link>
          </li>
          <li>
            <Link to="#">소식 </Link>
          </li>
          <li>
            <Link to="#">매장안내 </Link>
          </li>
          <li>
            <Link to="#">창업안내 </Link>
          </li>
        </ul>
      </header>

      {!isDetail && (
        <>
          <div className="title">
            <h2>
              <Link to="/">COFFEE HOUSE </Link>
            </h2>
          </div>

          {/* <div className="btn">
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
          </div> */}

          <input
            value={search}
            placeholder="메뉴를 입력하세요"
            onChange={(e) => {
              setSearch(e.target.value);
            }}
          />
        </>
      )}

      {/* {!isDetail && (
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
        ></Swiper>
      )} */}
      {!isDetail && search.trim() !== "" && (
        <ul className="search">
          {result.map((item) => {
            return (
              <>
                <Menu item={item} />
              </>
            );
          })}
        </ul>
      )}
      <div>
        <ul className="menuBtn">
          <li>
            <Link to="/">
              <p>전체</p>
            </Link>
          </li>
          <li>
            <Link to="/coffee">
              <FontAwesomeIcon icon={faMugHot} />
            </Link>
          </li>
          <li>
            <Link to="/dessert">
              <FontAwesomeIcon icon={faCakeCandles} />
            </Link>
          </li>
        </ul>

        <Routes>
          <Route path="/" element={<Logo />}></Route>
          <Route path="/coffee" element={<Coffee />}></Route>
          <Route path="/dessert" element={<Dessert />}></Route>
          <Route path="/detail/:id" element={<Detail />}></Route>
        </Routes>

        {/* {!isDetail && (
          <div className="wrap">
            {result.map((item) => {
              return <Menu key={item.id} item={item} />;
            })}
          </div>
        )} */}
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
        <SwiperSlide>
          <img src="/img/1.PNG"></img>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/2.PNG"></img>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/3.PNG"></img>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/4.PNG"></img>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/5.PNG"></img>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/6.PNG"></img>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/7.PNG"></img>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/8.PNG"></img>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/9.PNG"></img>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/10.PNG"></img>
        </SwiperSlide>
      </Swiper>
      <footer>
        <ul className="contact">
          <li>
            <Link to="#">이용약관</Link>
          </li>
          <li>
            <Link to="#">개인정보처리방침</Link>
          </li>
          <li>
            <Link to="#">위치기반서비스 이용약관</Link>
          </li>
          <li>
            <Link to="#">사업자정보확인</Link>
          </li>
        </ul>
        <ul className="info">
          <li>대표이사 : 문영주</li>
          <li>개인정보보호책임자 : 전인복</li>
          <li>사업자등록번호 : 404-86-01054</li>
          <li>통신판매업종신고증 : 제 2018-서울중구-0353호</li>
          <li>대표이메일 : helpmaster@coffeehouse.co.kr</li>
        </ul>
        <div className="copyright">
          Copyright ⓒ 2021 Coffee House Co., LTD. All Rights Reserved.
        </div>
      </footer>
    </>
  );
}

export default App;
