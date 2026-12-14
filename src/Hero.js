import "./Hero.css";
import Blob from "./Blob";
import heroImage from "./images/hero-profile.webp";

function Hero({ language }) {
  return (
    <section className="hero-section">

      <div className="hero-left">

        <p className="hero-small">
          {language === "lt"
            ? "Sveiki, aš esu Silvija"
            : "Hi, I'm Silvija"}
        </p>

        <h1 className="hero-title">
          Front-end <br />
          <span>
            {language === "lt" ? "programuotoja" : "Developer"}
          </span>
        </h1>

        <p className="hero-text">
          {language === "lt"
            ? "Kuriu interneto svetaines ir žiniatinklio programas naudodama JavaScript ir React."
            : "I build websites and web applications using JavaScript and React."}
        </p>

        <a href="#projects">
          <button className="hero-button">
            {language === "lt" ? "Mano darbai" : "My projects"} ↓
          </button>
        </a>

      </div>

      <div className="hero-right">

        <Blob />

        <img
          src={heroImage}
          alt="Silvija"
          className="hero-image"
        />

      </div>

    </section>
  );
}

export default Hero;