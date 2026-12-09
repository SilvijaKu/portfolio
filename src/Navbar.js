import "./Navbar.css";

function Navbar({ language, setLanguage }) {
  return (
    <nav className="navbar-section">
      <div className="navbar-box">
        <div className="logo">Silvija Kulvietytė</div>

        <div className="nav-links">
          <a href="#projects">
            {language === "lt" ? "Projektai" : "Projects"}
          </a>

          <a href="#about">
            {language === "lt" ? "Apie mane" : "About"}
          </a>

          <a href="#contact">
            {language === "lt" ? "Kontaktai" : "Contact"}
          </a>

          <div className="language-switch">
            <button
              className={language === "lt" ? "active" : ""}
              onClick={() => setLanguage("lt")}
            >
              LT
            </button>

            <button
              className={language === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
            >
              EN
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;