// src/components/VideoSlider.tsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export const VideoSlider: React.FC = () => {
  return (
    <section className="video">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 6500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="mySwiper-2"
      >
        <SwiperSlide>
          <div className="box">
            <h1>every color of you</h1>
            <img src="src/assets/images/img9.jpg" alt="every color of you" />
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="box">
            <h1>Art Palette</h1>
            <img
              src="src/assets/images/why-take-landscape-photos-example.webp"
              alt="Art Palette"
            />
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
};
