import React from "react";
import { Link } from "react-router-dom";

import Counter from "../components/Counter";

import Banner from "../components/Banner";
import About from "../components/About";
import TeamSection from "../components/TeamSection";
import GallerySection from "../components/GallerySection";
import TestimonialSection from "../components/TestimonialSection";

export default function Home() {
  return (
    <>
       
       <Banner /><br/><br/>
       <About/>
      <Counter />
      <TeamSection />
      <GallerySection />
      {/* <TestimonialSection /> */}

    </>
  );
}
