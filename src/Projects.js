import "./Projects.css";
import ProjectCard from "./ProjectCard";

import sparely1 from "./images/sparely1.png";
import sparely2 from "./images/sparely2.png";
import bmw1 from "./images/bmw1.png";
import bmw2 from "./images/bmw2.png";

function Projects({ language }) {

  const projects = [
    {
      id: 1,
      images: [sparely1, sparely2],
      category: "Web Development",
      title: "Spare.ly",
      description: language === "lt"
        ? "Naudotų automobilių dalių skelbimų platforma, sukurta komandiniam universiteto projektui. Sistema turi skelbimų paiešką, filtravimą, vartotojų paskyras ir skelbimų valdymą."
        : "A used car parts marketplace developed as a university team project. The platform features listing search, filtering, user accounts and listing management.",
      tech: "React • Vite • JavaScript • PHP • MariaDB",
      codeLink: "https://github.com/SilvijaKu/sparely"
    },

    {
      id: 2,
      images: [bmw1, bmw2],
      category: "Web Development",
      title: language === "lt"
        ? "BMW dalių parduotuvė"
        : "BMW Parts Store",
      description: language === "lt"
        ? "Automobilių dalių parduotuvė su produktų katalogu, paieška, filtravimu ir duomenų baze."
        : "A car parts store featuring a product catalogue, search, filtering and database integration.",
      tech: "HTML • CSS • PHP • MariaDB",
      codeLink: "https://github.com/SilvijaKu/bmw-parts-store"
    }
  ];

  return (
    <section className="projects-section" id="projects">

      <h2 className="projects-title">
        {language === "lt" ? "Mano darbai" : "My projects"}
      </h2>

      <div className="row g-4">

        {projects.map((project) => (

          <div className="col-12" key={project.id}>

            <ProjectCard
              id={project.id}
              images={project.images}
              category={project.category}
              title={project.title}
              description={project.description}
              tech={project.tech}
              codeLink={project.codeLink}
              language={language}
            />

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;