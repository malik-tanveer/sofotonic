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
import Design from "./components/Service/Design";
import Branding from "./components/Service/Branding";
import Marketing from "./components/Service/Marketing";
import Social from "./components/Service/Social";
import Ecommerce from "./components/Service/Ecommerce";
import CMS from "./components/Service/CMS";


function App() {
  return (
    <>
      {/* Navbar har page par */}
      <Navbar />

      {/* Pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/started" element={<Get_started />} />
        <Route path="*" element={<Not_found />} />

        <Route path="/web" element={<Web />} />
        <Route path="/mobile" element={<Mobile />} />
        <Route path="/design" element={<Design />} />
        <Route path="/branding" element={<Branding />} />
        <Route path="/social" element={<Social />} />
        <Route path="/marketing" element={<Marketing />} />
        <Route path="/ecommerce" element={<Ecommerce />} />
        <Route path="/cms" element={<CMS />} />

      </Routes>
      <Footer />
    </>
  );
}

export default App;
