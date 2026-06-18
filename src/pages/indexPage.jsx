import Hero from "../components/index/Hero";
import Features from "../components/index/Features";
import SparkySection from "../components/index/SparkySection";
import Stats from "../components/index/Stats";
import Students from "../components/index/Students";
import Experts from "../components/index/Experts";
import "../assets/css/style.module.css"
const IndexPage = () => {
  return (
    <>
      <Hero />
      <Features />
      <SparkySection />
      <Stats />
      <Students />
      <Experts />
    </>
  );
};

export default IndexPage;