import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

export const ColorMix = () => {
  return (
    <section className="color" id="color">
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        loop
        className="mySwiper"
      >
        {/* Page 1 */}
        <SwiperSlide>
          <div className="container">
            <div className="list-color">
              <div className="color-1 colors">
                <p>5F6F52</p>
                <p>Dark Olive Green</p>
              </div>
              <div className="color-2 colors">
                <p>A9B388</p>
                <p>Laurel Green</p>
              </div>
              <div className="color-3 colors">
                <p>FEFAE0</p>
                <p>Cornsilk</p>
              </div>
              <div className="color-4 colors">
                <p>F9EBC7</p>
                <p>Lemon Meringue</p>
              </div>
              <div className="color-5 colors">
                <p>B99470</p>
                <p>Camel</p>
              </div>
              <div className="color-6 colors">
                <p>C4661F</p>
                <p>Alloy Orange</p>
              </div>
              <div className="color-7 colors">
                <p>783D19</p>
                <p>Russet</p>
              </div>
            </div>

            <div className="content">
              <h1>color</h1>
              <h1>mix</h1>
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Pariatur voluptas iste illo rerum quaerat reiciendis quibusdam
                delectus quasi sed? Similique corporis, ipsa possimus pariatur
                dignissimos commodi repudiandae expedita fugiat dolorem!
                Voluptatum itaque fugiat aspernatur mollitia assumenda error
                expedita eligendi dolorem, placeat facere, dolores
                necessitatibus magni explicabo non nobis temporibus odit!
              </p>
              <a href="raw_about.html" className="btn--explore">
                Explore
              </a>
            </div>
          </div>
        </SwiperSlide>

        {/* Page 2 */}
        <SwiperSlide>
          <div className="container-1">
            <div className="content">
              <h1>color</h1>
              <h1>mix</h1>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Ducimus perspiciatis aliquid voluptates, nisi at corrupti
                recusandae libero reprehenderit eveniet eaque doloribus voluptas,
                quos ad necessitatibus? Quaerat officia fugiat tempore dolores
                alias! Deserunt magnam omnis est quos sed facere placeat
                asperiores quia pariatur molestias necessitatibus cumque
                doloribus veritatis doloremque, ipsa quae.
              </p>
              <a href="raw_explore.html" className="btn--explore">
                Explore
              </a>
            </div>

            <div className="image">
              <img src="src\assets\images\page-2.png" alt="pantone" />
            </div>
          </div>
        </SwiperSlide>

        {/* Page 3 */}
        <SwiperSlide>
          <div className="container-2">
            <div className="image">
              <img src="src/assets/images/download.png" alt="color" />
            </div>

            <div className="content">
              <h1>color</h1>
              <h1>mix</h1>
              <a href="raw_explore.html" className="btn--explore">
                Explore
              </a>
            </div>
          </div>
        </SwiperSlide>

        {/* Page 4 */}
        <SwiperSlide>
          <div className="container-3">
            <div className="title">
              <h1>pantone</h1>
            </div>
            <div className="image">
              <img
                src="src/assets/images/Shades Of Blue Color Palette Poster.jpg"
                alt="pantone"
              />
            </div>
            <div className="btn">
              <a href="raw_explore.html" className="btn--explore">
                Explore
              </a>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
};
