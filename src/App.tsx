import { MotionConfig } from "framer-motion";
import { Blobs } from "./components/Blobs";
import { BookTour } from "./components/BookTour";
import { DailySchedule } from "./components/DailySchedule";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Hero } from "./components/Hero";
import { MobileActionBar } from "./components/MobileActionBar";
import { Navbar } from "./components/Navbar";
import { Programs } from "./components/Programs";
import { Testimonials } from "./components/Testimonials";
import { Videos } from "./components/Videos";
import { WaveDivider } from "./components/WaveDivider";
import { WhyUs } from "./components/WhyUs";

export default function App() {
  return (
    // reducedMotion="user" makes every framer-motion animation honour prefers-reduced-motion.
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only z-[60] rounded-full bg-white px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <Blobs />
      <Navbar />
      <main id="main" className="relative overflow-x-clip">
        <Hero />
        <WhyUs />
        <div className="relative">
          <WaveDivider className="text-white/45" />
          <div className="bg-white/45">
            <Programs />
          </div>
          <WaveDivider className="text-white/45" flip />
        </div>
        <DailySchedule />
        <Gallery />
        <Videos />
        <Testimonials />
        <FAQ />
        <BookTour />
      </main>
      <Footer />
      <MobileActionBar />
    </MotionConfig>
  );
}
