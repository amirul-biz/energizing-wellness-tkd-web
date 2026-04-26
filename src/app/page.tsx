import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Expect from "@/components/Expect";
import Achievements from "@/components/Achievements";
import Services from "@/components/Services";
import Trainers from "@/components/Trainers";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import SocialSection from "@/components/SocialSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div style={{ fontFamily: "'Roboto', sans-serif", background: "#FFFFFF", color: "#06111E", overflowX: "hidden" }}>
      <Navbar />
      <Hero />
      <About />
      <Expect />
      <Achievements />
      <Services />
      <Trainers />
      <Testimonials />
      <FAQ />
      <SocialSection />
      <Contact />
      <Footer />
    </div>
  );
}
