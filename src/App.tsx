import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import SpiderWeb from "./components/SpiderWeb";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { useReveal } from "./hooks/useReveal";
import { useScrollGradient } from "./hooks/useScrollGradient";
import Home from "./pages/Home";
import About from "./pages/About";
import Domains from "./pages/Domains";
import Events from "./pages/Events";
import Team from "./pages/Team";
import Contact from "./pages/Contact";

export default function App() {
  useScrollGradient(); useReveal();
  const { pathname } = useLocation();
  useEffect(() => { scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <SpiderWeb /><Navbar />
      <Routes>
        <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/domains" element={<Domains />} />
        <Route path="/events" element={<Events />} /><Route path="/team" element={<Team />} /><Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}
