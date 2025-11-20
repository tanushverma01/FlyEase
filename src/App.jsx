import React from "react";
import { Routes, Route } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

import HomePage from "./pages/HomePage";
import Auth from "./pages/Auth";
import About from "./pages/About";
import Contact from "./pages/Contact";
import BookNow from "./pages/BookNow";
import Destination from "./pages/Destination";
import DestinationDetail from "./pages/DestinationDetail";

import "./App.css";
import "./styles/destination.css";
import "./styles/destination-detail.css";

function App() {
  return (
    <>
      <BackToTop />
      
      <Routes>
        {/* Main website routes with Navbar and Footer */}
        <Route path="/" element={
          <>
            <Navbar />
            <HomePage />
            <Footer />
          </>
        } />
        <Route path="/book-now" element={
          <>
            <Navbar />
            <BookNow />
            <Footer />
          </>
        } />
        <Route path="/auth" element={
          <>
            <Navbar />
            <Auth />
            <Footer />
          </>
        } />
        <Route path="/about" element={
          <>
            <Navbar />
            <About />
            <Footer />
          </>
        } />
        <Route path="/contact" element={
          <>
            <Navbar />
            <Contact />
            <Footer />
          </>
        } />
        
        {/* Destination routes - these have their own Navigation and Footer */}
        <Route path="/destinations" element={<Destination />} />
        <Route path="/destination/:id" element={<DestinationDetail />} />
      </Routes>
    </>
  );
}

export default App;