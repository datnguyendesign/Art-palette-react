import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Import images

export const RandomImageExplore: React.FC = () => {
  return (
    <section className="randImg">
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        className="mySwiper-1"
      >
        {/* Page 1 */}
        <SwiperSlide>
          <div className="container">
            <div className="box-container-1">
              <div className="box">
                <img src="src/assets/images/download-1.jpg" alt="Random 1" />
              </div>
              <div className="box">
                <img src="src/assets/images/img4.jpg" alt="Random 2" />
              </div>
              <div className="box">
                <img src="src/assets/images/30 Of The Most Memorable Pics From The 2018 International Landscape Photographer Of The Year Contest.jpg" alt="Random 3" />
              </div>
            </div>

            <div className="box-container-2">
              <div className="box text-1">
                <h1>creatives</h1>
                <p>in your own way</p>
                <a href="raw_explore.html" className="btn--explore">
                  Explore
                </a>
              </div>
              <div className="box">
                <img src="src/assets/images/Cheap DIY Artwork!.jpg" alt="Random 4" />
              </div>
              <div className="box">
                <img src="src/assets/images/img10.jpg" alt="Random 5" />
              </div>
              <div className="box text-2">
                <p>
                  "A photograph is usually looked at - seldom looked into."
                </p>
                <h2>Ansel Adam</h2>
              </div>
              <div className="box">
                <img src="src/assets/images/AstroBank commercial illustrations-1.png" alt="Random 6" />
              </div>
              <div className="box">
                <img src="src/assets/images/on Twitter.jpg" alt="Random 7" />
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Page 2 */}
        <SwiperSlide>
          <div className="container-1">
            <div className="box-container-1">
              <div className="box img">
                <img src="src/assets/images/b4102c5a-e5a7-4714-9161-27256e87ddca.jpg" alt="Random 8" />
              </div>
              <div className="box text-1">
                <h1>creatives</h1>
                <p>in your own way</p>
                <a href="raw_explore.html" className="btn--explore">
                  Explore
                </a>
              </div>
            </div>

            <div className="box-container-2">
              <div className="box text-2">
                <h1>colorful</h1>
                <h2>life</h2>
              </div>
              <div className="box img">
                <img src="src/assets/images/20 Outdoor Photoshoot Ideas - Easy Backyard Photography Guide.jpg" alt="Random 9" />
              </div>
            </div>

            <div className="box-container-3">
              <div className="box img">
                <img src="src/assets/images/Caterina Blume _ Saatchi Art.jpg" alt="Random 10" />
              </div>
              <div className="box text-3">
                <p>
                  “Painting is poetry that is seen rather than felt, and poetry
                  is painting that is felt rather than seen.”
                </p>
                <h3>Leonardo da Vinci</h3>
              </div>
            </div>

            <div className="box-container-4">
              <div className="box">
                <img src="src/assets/images/img2.jpg" alt="Random 11" />
              </div>
              <div className="box">
                <img src="src/assets/images/Thierry Gauthier on Twitter _ Flower background iphone, Pink flowers wallpaper, Cherry blossom wallpaper.jpg" alt="Random 12" />
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
};

