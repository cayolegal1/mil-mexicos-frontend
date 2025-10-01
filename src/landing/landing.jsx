import React from "react";
import Header from "../components/header/header";
import Footer from "../components/footer/footer";
import Hero from "./components/hero";
import Work from "./components/work";
import Challanges from "./components/challanges";
import Features from "./components/features";
import Reviews from "./components/reviews";
import Join from "./components/join";

const Landing = () => {
  return (
    <>
      <Header />
      <main className="main">
        <Hero />
        <Work />
        <Challanges />
        <Features />
        <Reviews />
        <Join />
        <Footer />
      </main>
    </>
  );
};

export default Landing;
