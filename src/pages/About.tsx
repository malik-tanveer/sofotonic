import Different from "../components/About/Different";
import Faq from "../components/About/Faq";
import Hero from "../components/About/Hero";
import Mission from "../components/About/Mission";
import Story from "../components/About/Story";
import Team from "../components/About/Team";
import Values from "../components/About/Values";
import Vision from "../components/About/Vision";

const About = () => {
  return (
    <>
      {/* About Page Hero Section */}
      <section className="relative py-20 md:py-28 lg:py-32 bg-[#0B2E33] overflow-hidden">
        {/* Simple Clean Glow Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] md:w-[1000px] md:h-[1000px] bg-[#B8E3E9]/10 rounded-full blur-[200px]" />
        </div>
        <Hero />
        <Mission />
        <Vision />
        <Team />
        <Story />
        <Values />
        <Different />
        <Faq />
      </section>
    </>
  );
};

export default About;