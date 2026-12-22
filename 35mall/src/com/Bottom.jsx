import data from "../data";
import Card from "./Card";
import "../App.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/scrollbar";
import { Scrollbar, Mousewheel } from "swiper/modules";
function Bottom() {
  const result = data.filter((item) => {
    return item.category == "하의";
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
        <SwiperSlide className="bottom">
          <img src="/img/bottom.png"></img>
          <h2>FIND YOUR FIT</h2>
          <p>나에게 가장 잘 어울리는 실루엣</p>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/bottom1.png"></img>
          <h2>MOVE YOUR WAY</h2>
          <p>더 자유롭게, 더 나답게</p>
        </SwiperSlide>
        <SwiperSlide>
          <img src="/img/bottom2.png"></img>
          <h2>BEYOND THE BASICS</h2>
          <p>기본을 넘어 더욱 감각적으로</p>
        </SwiperSlide>
      </Swiper>

      <h3>하의</h3>
      <ul className="wrap">
        <Card data={result} />
      </ul>
    </>
  );
}
export default Bottom;
