import Testiomnal from "../components/Home/Testiomnal"
import Stats from "../components/Home/Stats";
import Hero from "../components/Home/Hero";
import CTA from "../components/Home/CTA"
import Services from "../components/Home/Services";
import WhyChooseUs from "../components/Home/WhyChooseUs";
import Process from "../components/Home/Process";

const Home = () => {
  return (
   <>
    <div> 
      <Hero />
      <Stats/>
      <WhyChooseUs/>
      <Process/>
      <Services/>
      <Testiomnal/>
      <CTA/>
    </div>
    </>
  );
};

export default Home;
