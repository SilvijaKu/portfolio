import "./About.css";

import htmlIcon from "./images/icons/html.png";
import cssIcon from "./images/icons/css.png";
import jsIcon from "./images/icons/js.png";
import figmaIcon from "./images/icons/figma.png";
import photoshopIcon from "./images/icons/photoshop.png";
import illustratorIcon from "./images/icons/illustrator.png";
import cppIcon from "./images/icons/cpp.png";
import reactIcon from "./images/icons/react.png";
import phpIcon from "./images/icons/php.svg";
import mariadbIcon from "./images/icons/mariadb.svg";

function About({ language }) {
  const tools = [
    { name: "HTML", image: htmlIcon },
    { name: "CSS", image: cssIcon },
    { name: "JavaScript", image: jsIcon },
    { name: "React", image: reactIcon },
    { name: "PHP", image: phpIcon },
    { name: "MariaDB", image: mariadbIcon },
    { name: "C++", image: cppIcon },
    { name: "Figma", image: figmaIcon },
    { name: "Photoshop", image: photoshopIcon },
    { name: "Illustrator", image: illustratorIcon }
  ];

  return (
    <section className="about-section" id="about">

      <div className="about-card">

        <div className="about-left">

          <h2>
            {language === "lt" ? "Apie mane" : "About me"}
          </h2>

          <p>
            {language === "lt"
              ? "Esu Silvija, VILNIUS TECH multimedijos ir kompiuterinio dizaino ketvirto kurso studentė. Domiuosi front-end programavimu ir šiuolaikinėmis žiniatinklio technologijomis."
              : "I'm Silvija, a fourth-year Multimedia and Computer Design student at VILNIUS TECH. I'm interested in front-end development and modern web technologies."}
          </p>

          <p>
            {language === "lt" ? "Kuriu svetaines naudodama " : "I build websites using "}
            <span>HTML, CSS, JavaScript {language === "lt" ? "ir" : "and"} React</span>
            {language === "lt"
              ? ". Taip pat turiu PHP ir duomenų bazių pagrindus."
              : ". I also have basic knowledge of PHP and databases."}
          </p>

          <p>
            {language === "lt"
              ? "Turiu patirties dirbant su Figma, Adobe Photoshop ir Illustrator, todėl kurdama svetaines atsižvelgiu ir į jų vizualinę išvaizdą bei patogumą naudotojui."
              : "I have experience with Figma, Adobe Photoshop and Illustrator, which helps me create visually appealing and user-friendly websites."}
          </p>

          <p>
            {language === "lt"
              ? "Siekiu tobulėti front-end programavimo srityje, įgyti praktinės patirties ir prisidėti prie realių projektų kūrimo."
              : "My goal is to improve my front-end development skills, gain practical experience and contribute to real-world projects."}
          </p>

        </div>

        <div className="about-right">

          <h3>
            {language === "lt" ? "Technologijos ir įrankiai" : "Technologies and tools"}
          </h3>

          <div className="about-line"></div>

          <div className="tools">

            {tools.map((tool, index) => (

              <div className="tool-pill" key={index}>

                <img
                  src={tool.image}
                  alt={tool.name}
                  className="tool-icon"
                />

                {tool.name}

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;