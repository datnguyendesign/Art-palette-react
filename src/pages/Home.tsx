import React from "react";
import { Header } from "../components/Header";
import { HomeSlider } from "../components/HomeSlider";
import { ColorMix } from "../components/ColorMix";
import { RandomImageExplore } from "../components/RandomImageExplore";
import { VideoSlider } from "../components/VideoSlider";
import { Footer } from "../components/Footer";

function Home() {
  return (
    <>

      <Header />
      <HomeSlider />
      <ColorMix />
      <RandomImageExplore />
      <VideoSlider />
      <Footer />
    </>
  );
}

export default Home;

