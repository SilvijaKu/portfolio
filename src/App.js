import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";

import Navbar from "./Navbar";
import Hero from "./Hero";
import Projects from "./Projects";
import About from "./About";
import Contact from "./Contact";

function App() {

  const [language, setLanguage] = useState("lt");

  return (
    <div className="App">

      <Navbar language={language} setLanguage={setLanguage} />
      <Hero language={language} />
      <Projects language={language} />
      <About language={language} />
      <Contact language={language} />

    </div>
  );
}

export default App;