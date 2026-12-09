import { useState } from "react";

function ProjectCard(props) {

  const [currentImage, setCurrentImage] = useState(0);

  function nextImage() {
    setCurrentImage((currentImage + 1) % props.images.length);
  }

  function previousImage() {
    setCurrentImage(
      (currentImage - 1 + props.images.length) % props.images.length
    );
  }

  return (
    <>

      <div className="project-card">

        <div className="project-gallery">

          <div className="project-image-wrapper">

            <button
              type="button"
              className="project-image-button"
              data-bs-toggle="modal"
              data-bs-target={`#modal${props.id}`}
            >
              <img
                src={props.images[currentImage]}
                alt={props.title}
                className="project-image"
              />
            </button>

            <button
              className="gallery-arrow previous"
              onClick={previousImage}
              aria-label={props.language === "lt" ? "Ankstesnė" : "Previous"}
            >
              ‹
            </button>

            <button
              className="gallery-arrow next"
              onClick={nextImage}
              aria-label={props.language === "lt" ? "Kita" : "Next"}
            >
              ›
            </button>

          </div>

          <div className="gallery-dots">

            {props.images.map((image, index) => (

              <button
                key={index}
                className={`gallery-dot ${currentImage === index ? "active" : ""}`}
                onClick={() => setCurrentImage(index)}
                aria-label={`${index + 1}`}
              />

            ))}

          </div>

        </div>

        <div className="project-info">

          <p className="project-category">{props.category}</p>

          <h3>{props.title}</h3>

          <p className="project-description">{props.description}</p>

          <p className="project-tech">{props.tech}</p>


          <div className="project-buttons">

            <a
              href={props.codeLink}
              target="_blank"
              rel="noreferrer"
              className="btn project-btn-outline"
            >
              GitHub
            </a>

        </div>

        </div>

      </div>

      <div
        className="modal fade"
        id={`modal${props.id}`}
        tabIndex="-1"
      >

        <div className="modal-dialog modal-dialog-centered modal-xl">

          <div className="modal-content image-modal-content">

            <button
              type="button"
              className="btn-close modal-close"
              data-bs-dismiss="modal"
              aria-label={props.language === "lt" ? "Uždaryti" : "Close"}
            ></button>

            <img
              src={props.images[currentImage]}
              alt={props.title}
              className="modal-preview-image"
            />

          </div>

        </div>

      </div>

    </>
  );
}

export default ProjectCard;