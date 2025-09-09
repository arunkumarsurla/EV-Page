import { FaPlay, FaPause, FaArrowRight } from "react-icons/fa";
import "./Hero.css";

const Hero = ({
  data,
  currentSlide,
  setCurrentSlide,
  isVideoPlaying,
  setIsVideoPlaying,
  totalSlides,
}) => {
  return (
    <section className="hero">
      <div className="hero-text">
        <h2>{data.title}</h2>
        <p>{data.subtitle}</p>
      </div>

      <div className="hero-explore">
        <p>Explore More</p>
        <FaArrowRight className="arrow" />
      </div>

      <div className="hero-controls">
        <ul className="hero-dots">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <li
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`hero-dot ${currentSlide === i ? "active" : ""}`}
            ></li>
          ))}
        </ul>

        <div
          className="hero-play"
          onClick={() => setIsVideoPlaying(!isVideoPlaying)}
        >
          {isVideoPlaying ? <FaPause /> : <FaPlay />}
          <span>See the Video</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
