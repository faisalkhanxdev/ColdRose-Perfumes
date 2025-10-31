import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import PublicReview from "./components/PublicReview";
import PerfumeCollection from "./components/PerfumeCollection";

const App = () => {
  return (
    <div className="min-h-screen bg-[#faf8f6] scroll-smooth">
      <section id="home">
        <Navbar />
      </section>

      <Hero />
      <section id="home"></section>

      <section id="overview">
        <About />
      </section>

      <section id="products">
        <PerfumeCollection />
      </section>

      <section id="reviews">
        <PublicReview />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <Footer />
    </div>
  );
};

export default App;
