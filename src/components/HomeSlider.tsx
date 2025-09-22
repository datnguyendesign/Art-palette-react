import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";

export const HomeSlider = () => {
  const images = [
    "src/assets/images/Landscape [7] - Moonlight Mountain by ncoll36 on DeviantArt.jpg",
    "src/assets/images/Girls Series, BM.jpg",
    "src/assets/images/img2.jpg",
    "src/assets/images/mobile_wallpaper2_by_maria_shanina_png by Maria.png",
    "src/assets/images/img3.jpg",
    "src/assets/images/minimalist art.jpg",
    "src/assets/images/Premium Vector _ Beautiful mountain chain landscape at sundown.jpg",
    "src/assets/images/Sunset IPhone X.jpg",
    "src/assets/images/download-1.jpg",
  ];

  return (
    <section className="home">
      <Swiper
        modules={[EffectCoverflow, Autoplay]}
        effect="coverflow"
        grabCursor
        centeredSlides
        slidesPerView="auto"
        loop
        autoplay={{ delay: 1500, disableOnInteraction: false }}
        coverflowEffect={{
          rotate: 20,
          stretch: 0,
          depth: 200,
          modifier: 1,
          slideShadows: true,
        }}
        className="mySwiper-home"
      >
        {images.map((src, i) => (
          <SwiperSlide key={i}>
            <img src={src} alt={`slide-${i}`} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="content">
        <h1 className="title">
          Art <span>palette</span>
        </h1>
        <h2 className="slogan">Creative in your own way</h2>
      </div>
    </section>
  );
};
