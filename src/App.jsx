import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// Importing components
import Counter from "./Counter";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import HomePage from "./Pages/HomePage";
import Services from "./Pages/Services";
import { Contact } from "./Pages/Contact";
import AboutUsPage from "./Pages/AboutUsPage";
import ServiceDetails from "./Pages/ServiceDetails";
import Products from "./Pages/Products";
import ServiceTest from "./Pages/ServiceTest";

function App() {
  return (
    <>
      <div className="App ">
        <Router>
          {/* start header */}
          <Navbar />
          {/* end header */}

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<AboutUsPage />} />
             <Route path="*" element={<h1>404 not found </h1>} />
             <Route path="/services/:id" element={<ServiceDetails />} />
             <Route path="/products" element={<Products />} />
             <Route path="/ServiceTest" element={<ServiceTest />} />
          </Routes>

          {/* start footer */}
          <Footer />
          {/* end footer */}
          {/* <Counter /> */}
        </Router>
      </div>
    </>
  );
}

export default App;
