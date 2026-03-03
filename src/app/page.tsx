import Expertise from "./components/landingPage/Expertise";
import HeroSection from "./components/landingPage/HeroSection";
import WhyWeDo from "./components/landingPage/WhyWeDo";
import AboutUs from "./components/landingPage/AboutUs";
import OurWorks from "./components/landingPage/OurWorks";
export default function Home() {
  return (
    <main>
      <HeroSection />
      <WhyWeDo/>
      <Expertise/>
      <AboutUs/>
      <OurWorks/>
    </main>
  );
}
