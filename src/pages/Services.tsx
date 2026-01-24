import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Hero from "../components/Service/Hero";
import CTA from "../components/Service/CTA";
import ServiceSection from "../components/Service/ServiceSection";

const Services = () => {
  return (
    <>
      <Hero />

      <ServiceSection/>

      <CTA />

    </>
  );
};

export default Services;