import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Not_found from "./pages/Not_found"
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Get_started from "./pages/Get_started";

function App() {
  return (
    <>
      {/* Navbar har page par */}
      <Navbar />

      {/* Pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/started" element={<Get_started />} />
        <Route path="*" element={<Not_found />} />
      </Routes>

      {/* Footer har page par */}
      <Footer />
    </>
  );
}

export default App;
