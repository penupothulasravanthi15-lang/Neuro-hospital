import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home";
import About from "./pages/About/About";
// import Neurology from "./pages/Neurology/Neurology";

import "./App.css";
import Services from "./components/Services/Services";
import Doctors from "./pages/Doctors/Doctors";
import Contact from "./components/Contact/Contact";
import Appointment from "./components/Appointment/Appointment";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/services" element={<Services />} />

        <Route path="/doctors" element={<Doctors />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/appointment" element={<Appointment />} />
        
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;