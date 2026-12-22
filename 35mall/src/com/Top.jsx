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
        <SwiperSlide>
          <img src="/img/upper.avif"></img>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/upper1.webp"></img>
          {/* <h2>심플하지만 확실한 존재감.</h2> */}
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/upper2.webp"></img>
          {/* <h2>감각적인 디테일로 완성하는 나만의 스타일.</h2> */}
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
