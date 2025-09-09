import video1 from "../../assets/video1.mp4";
import img1 from "../../assets/image1.png";
import img2 from "../../assets/image2.png";
import img3 from "../../assets/image3.png";
import "./Background.css";

const Background = ({ isVideoPlaying, currentSlide }) => {
  const images = [img1, img2, img3];

  return (
    <div className="background-wrapper">
      {isVideoPlaying ? (
        <video className="background fade-in" loop autoPlay muted>
          <source src={video1} type="video/mp4" />
        </video>
      ) : (
        <img
          src={images[currentSlide]}
          alt="background"
          className="background fade-in"
        />
      )}
    </div>
  );
};

export default Background;
