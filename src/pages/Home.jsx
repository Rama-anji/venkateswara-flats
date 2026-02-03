import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import OneBHK from "../sections/OneBHK";
import Amenities from "../sections/Amenities";
import Gallery from "../sections/Gallery";
import Location from "../sections/Location";
import Availability from "../sections/Availability";
import Testimonials from "../sections/Testimonials";
import Contact from "../sections/Contact";
import FloatingCTA from "../components/FloatingCTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <OneBHK />
      <Amenities />
      <Gallery />
      <Location />
      <Availability />
      <Testimonials />
      <Contact />
      <FloatingCTA />
      <Footer />
    </>
  );
}
