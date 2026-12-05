import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Not_found from "./pages/Not_found"
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";

import Get_started from "./pages/Get_started";
import Web from "./components/Service/Web";
import Mobile from "./components/Service/Mobile";
import DesignBranding from "./components/Service/DesignBranding";
import Marketing from "./components/Service/Marketing";
import Social from "./components/Service/Social";
import Ecommerce from "./components/Service/Ecommerce";
import CMS from "./components/Service/CMS";
import Projects from "./pages/Projects";


function App() {
  return (
    <>
      <Navbar />

      {/* Pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/started" element={<Get_started />} />
        <Route path="*" element={<Not_found />} />

        <Route path="/services/web-development" element={<Web />} />
        <Route path="/services/mobile-app-development" element={<Mobile />} />
        <Route path="/services/branding-design" element={<DesignBranding />} />
        <Route path="/services/social-media-management" element={<Social />} />
        <Route path="/services/digital-marketing-seo" element={<Marketing />} />
        <Route path="/services/ecommerce-solutions" element={<Ecommerce />} />
        <Route path="/services/wordpress-shopify" element={<CMS />} />


      </Routes>
      <Footer />
    </>
  );
}

export default App;
