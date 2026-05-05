import Navbar from "../components/index/Navbar";
import Hero from "../components/index/Hero";
import Features from "../components/index/Features";
import SparkySection from "../components/index/SparkySection";
import Stats from "../components/index/Stats";
import Students from "../components/index/Students";
import Experts from "../components/index/Experts";
import Footer from "../components/layout/Footer";
import "../assets/css/style.module.css"
const IndexPage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <SparkySection />
      <Stats />
      <Students />
      <Experts />
      <Footer />
    </>
  );
};

export default IndexPage;