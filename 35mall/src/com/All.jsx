import data from "../data";
import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import Card from "./Card";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "../App.css";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

function All() {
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
          <img src="/img/visual.jpg"></img>
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <img src="/img/visual1.jpg"></img>
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <img src="/img/visual2.jpg"></img>
        </SwiperSlide>
      </Swiper>
      <h3>전체상품</h3>
      <ul className="wrap">
        <Card data={data} />
      </ul>
    </>
  );
}
export default All;
