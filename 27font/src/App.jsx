import "./App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faFile } from "@fortawesome/free-solid-svg-icons";
import { faCircleUser } from "@fortawesome/free-regular-svg-icons";
import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "./styles.css";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";

function App() {
  return (
    <>
      <img src="/img/favicon.svg"></img>
      <div></div>
      <p>
        <FontAwesomeIcon icon={faHouse} />
      </p>
      <p>
        <FontAwesomeIcon icon={faFile} />
      </p>
      <p>
        <FontAwesomeIcon icon={faCircleUser} />
      </p>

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
          <img src="./img/pic4.jpg"></img>
        </SwiperSlide>
        <SwiperSlide>
          <img src="./img/pic4.jpg"></img>
        </SwiperSlide>
        <SwiperSlide>
          <img src="./img/pic4.jpg"></img>
        </SwiperSlide>
        <SwiperSlide>
          <img src="./img/pic4.jpg"></img>
        </SwiperSlide>
        <SwiperSlide>
          <img src="./img/pic4.jpg"></img>
        </SwiperSlide>
      </Swiper>
    </>
  );
}

export default App;
