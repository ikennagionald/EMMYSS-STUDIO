/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import BookingForm from "./components/BookingForm";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white overflow-hidden font-sans antialiased selection:bg-[#F4B400] selection:text-[#0B0B0B] relative">
      {/* Decorative Brand Ambient Background Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#241338] rounded-full blur-[150px] opacity-45 pointer-events-none -mr-48 -mt-48 z-0"></div>
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-[#1A1028] rounded-full blur-[140px] opacity-30 pointer-events-none -ml-40 z-0"></div>
      <div className="absolute top-1/2 right-1/4 w-[450px] h-[450px] bg-[#241338]/30 rounded-full blur-[130px] opacity-25 pointer-events-none z-0"></div>

      {/* Prime Header navigation links */}
      <Navbar />

      {/* Hero display block */}
      <main>
        {/* Fullscreen Hero space */}
        <Hero />

        {/* Narrative / About Block */}
        <About />

        {/* Categories / Services Grid */}
        <Services />

        {/* Photo & Video prints masonry layout */}
        <Portfolio />

        {/* Value creation details & statistics */}
        <WhyChooseUs />

        {/* Customer recommendation reviews */}
        <Testimonials />

        {/* Interactive booking validation form */}
        <BookingForm />

        {/* Click routes direct & Google maps frame */}
        <Contact />
      </main>

      {/* Footer social navigation routes */}
      <Footer />
    </div>
  );
}
