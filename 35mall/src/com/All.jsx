import data from "../data";
import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import Card from "./Card";
import Best from "./Best";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "../App.css";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

function All() {
  const banner = ["/img/banner.png", "/img/banner1.png", "/img/banner2.png"];

  const total = banner.length;
  const random = Math.floor(Math.random() * total);

  // const [randomBanner] = useState(banner[random]);

  return (
    <>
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
          <img src="/img/visual.png"></img>
          <h2>THE BEAUTY OF SUBTLETY</h2>
          <p>은은함 속에서 발견하는 아름다움</p>
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <img src="/img/visual1.png"></img>
          <h2>LESS, BUT MORE</h2>
          <p>덜어낼수록 깊어지는 매력</p>
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <img src="/img/visual2.png"></img>
          <h2>A MOOD OF YOUR OWN</h2>
          <p>당신만의 분위기</p>
        </SwiperSlide>
      </Swiper>
      <Best />
      <img className="banner" src={banner[random]} alt="배너이미지"></img>
      <h3>전체상품</h3>
      <ul className="wrap">
        <Card data={data} />
      </ul>
    </>
  );
}
export default All;
