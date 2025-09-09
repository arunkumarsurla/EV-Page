import { useState, useEffect } from "react";
import Background from "./components/Background/Background";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import "./App.css";

function App() {
  const heroSlides = [
    { title: "Discover Your World", subtitle: "Explore endless possibilities" },
    { title: "Fuel Your Passion", subtitle: "Turn ideas into reality" },
    { title: "Dream. Build. Inspire.", subtitle: "Shape the future today" },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  return (
    <div className="app">
      <Background isVideoPlaying={isVideoPlaying} currentSlide={currentSlide} />
      <Navbar />
      <Hero
        data={heroSlides[currentSlide]}
        currentSlide={currentSlide}
        setCurrentSlide={setCurrentSlide}
        isVideoPlaying={isVideoPlaying}
        setIsVideoPlaying={setIsVideoPlaying}
        totalSlides={heroSlides.length}
      />
    </div>
  );
}

export default App;
