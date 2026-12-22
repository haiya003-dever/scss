import data from "../data";
import Card from "./Card";
import "../App.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/scrollbar";
import { Scrollbar, Mousewheel } from "swiper/modules";

function Top() {
  const result = data.filter((item) => {
    return item.category == "상의";
  });
  return (
    <>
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
        <SwiperSlide className="top">
          <img src="/img/top.png"></img>
          <h2>TOP YOUR GAME</h2>
          <p>한 끗 다른 스타일의 시작</p>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/top2.png"></img>
          <h2>IT'S IN THE DETAILS</h2>
          <p>작은 디테일이 만드는 특별함</p>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/top1.png"></img>
          <h2>BE YOUR OWN MOOD</h2>
          <p>오늘의 분위기는 내가 정해</p>
        </SwiperSlide>
      </Swiper>

      <h3>상의</h3>
      <ul className="wrap">
        <Card data={result} />
      </ul>
    </>
  );
}
export default Top;
