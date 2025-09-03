import React from "react";
import Hero from "../components/Hero";
import ServicesSection from "../components/ServicesSection";
import WorksSlider from "../components/WorksSlider";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonial from "../components/Testimonial";
import AmazingComponent from "../components/AmazingComponent";
import ContactUs from "../components/ContactUs";
import RenovationHero from "../components/RenovationHero";

const Home = () => {
  return (
    <>
      <Hero />
      <ServicesSection />
      <WorksSlider />
      <WhyChooseUs />
      <Testimonial />
      <AmazingComponent />
      <ContactUs />
      <RenovationHero />
    </>
  );
};

export default Home;
