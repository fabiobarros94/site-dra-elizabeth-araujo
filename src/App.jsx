import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Specialties from "./components/Specialties";
import AboutAndJourney from "./components/AboutAndJourney";
import LocationsAndFaq from "./components/LocationsAndFaq";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Navbar />
        <main>
          <Hero />
          <Specialties />
          <AboutAndJourney />
          <LocationsAndFaq />
        </main>
      </div>
    </MotionConfig>
  );
}
