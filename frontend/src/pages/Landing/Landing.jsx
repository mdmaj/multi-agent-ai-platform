import heroArt from "../../assets/hero.png";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import ProductOverview from "./components/ProductOverview.jsx";
import Features from "./components/Features.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import WorkspacePreview from "./components/WorkspacePreview.jsx";
import TechStack from "./components/TechStack.jsx";
import UseCases from "./components/UseCases.jsx";
import FAQ from "./components/FAQ.jsx";
import FinalCTA from "./components/FinalCTA.jsx";
import Footer from "./components/Footer.jsx";
import "./landing.css";

const Landing = () => (
  <div className="landing-page">
    <Navbar />
    <main>
      <Hero heroArt={heroArt} />
      <ProductOverview />
      <Features />
      <HowItWorks />
      <WorkspacePreview />
      <TechStack />
      <UseCases />
      <FAQ />
      <FinalCTA />
    </main>
    <Footer />
  </div>
);

export default Landing;
