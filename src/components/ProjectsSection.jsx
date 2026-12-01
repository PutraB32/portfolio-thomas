import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "../i18n/useLanguage.js";

function ProjectArtwork({ project, t, className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`project-art project-art-${project.category} ${className}`}
    >
      <img alt="" className="project-art-image" src={project.images[0]} />
      <div className="project-art-grid" />
      <span className="project-art-label">{t(project.roleKey)}</span>
    </div>
  );
}

function ProjectGallery({ project, t }) {
  const galleryRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToImage = (index) => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    gallery.scrollTo({
      left: gallery.clientWidth * index,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <div
      aria-label={t("projects.galleryLabel")}
      className="project-dialog-gallery"
      role="region"
    >
      <div
        className="project-dialog-gallery-track"
        onScroll={(event) => {
          const gallery = event.currentTarget;
          const nextIndex = Math.round(gallery.scrollLeft / gallery.clientWidth);
          setActiveIndex((currentIndex) =>
            currentIndex === nextIndex ? currentIndex : nextIndex,
          );
        }}
        ref={galleryRef}
      >
        {project.images.map((image, index) => (
          <div className="project-dialog-gallery-slide" key={image}>
            <img
              alt={`${t(project.titleKey)} (${index + 1})`}
              src={image}
            />
          </div>
        ))}
      </div>
      {project.images.length > 1 && (
        <>
          <button
            aria-label={t("projects.previousImage")}
            className="project-dialog-gallery-control is-previous"
            disabled={activeIndex === 0}
            onClick={() => scrollToImage(activeIndex - 1)}
            type="button"
          >
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <button
            aria-label={t("projects.nextImage")}
            className="project-dialog-gallery-control is-next"
            disabled={activeIndex === project.images.length - 1}
            onClick={() => scrollToImage(activeIndex + 1)}
            type="button"
          >
            <ChevronRight aria-hidden="true" size={20} />
          </button>
          <span aria-live="polite" className="project-dialog-gallery-count">
            {activeIndex + 1} / {project.images.length}
          </span>
        </>
      )}
    </div>
  );
}

function ProjectDetails({ project, t }) {
  return (
    <>
      <span className="project-dialog-role">{t(project.roleKey)}</span>
      <h2 id="project-dialog-title">{t(project.titleKey)}</h2>
      <p className="project-card-description">
        {t(project.descriptionKey)}
      </p>
      <ul
        aria-label={t("projects.technologyLabel")}
        className="project-tags"
      >
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <dl className="project-case-study">
        {[
          ["projects.architectureLabel", project.architectureKey],
          ["projects.schemaLabel", project.schemaKey],
          ["projects.flowLabel", project.flowKey],
          ["projects.businessLabel", project.businessKey],
        ].map(([labelKey, valueKey]) => (
          <div key={labelKey}>
            <dt>{t(labelKey)}</dt>
            <dd>{t(valueKey)}</dd>
          </div>
        ))}
      </dl>
      <p className="project-dialog-location">{t(project.locationKey)}</p>
    </>
  );
}

export default function ProjectsSection({ activeTab, setActiveTab, projects }) {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (selectedProject && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedProject]);

  const filters = [
    { id: "all", label: t("projects.all") },
    { id: "web", label: t("projects.mete") },
    { id: "backend", label: t("projects.agro") },
  ];

  const openProject = (project) => setSelectedProject(project);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-shell">
        <header className="projects-header" data-reveal>
          <div className="projects-heading">
            <span className="section-kicker">{t("projects.eyebrow")}</span>
            <h2>{t("projects.title")}</h2>
            <p>{t("projects.description")}</p>
          </div>

          <div
            aria-label={t("projects.filterLabel")}
            className="project-filters"
            role="group"
          >
            {filters.map((filter) => (
              <button
                aria-pressed={activeTab === filter.id}
                className={`project-filter ${
                  activeTab === filter.id ? "is-active" : ""
                }`}
                key={filter.id}
                onClick={() => setActiveTab(filter.id)}
                type="button"
              >
                {filter.label}
              </button>
            ))}
          </div>
        </header>

        <div className="project-grid">
          {projects.map((project) => (
            <article
              aria-controls="project-details-dialog"
              aria-haspopup="dialog"
              aria-label={`${t("projects.caseStudy")}: ${t(project.titleKey)}`}
              className="project-card"
              data-hover-card
              data-spotlight
              key={project.id}
              onClick={() => openProject(project)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openProject(project);
                }
              }}
              role="button"
              tabIndex={0}
            >
              <ProjectArtwork project={project} t={t} />

              <div className="project-card-content">
                <div className="project-card-meta">
                  <span>{t(project.dateKey)}</span>
                  <span>{t("projects.verified")}</span>
                </div>
                <h3>{t(project.titleKey)}</h3>
                <p className="project-card-description">
                  {t(project.descriptionKey)}
                </p>
                <ul
                  aria-label={t("projects.technologyLabel")}
                  className="project-tags"
                >
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>

                <div className="project-card-footer">
                  <span className="project-card-location">
                    {t(project.locationKey)}
                  </span>
                  <span className="project-open-hint">
                    {t("projects.caseStudy")}
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        aria-labelledby="project-dialog-title"
        className="project-dialog"
        id="project-details-dialog"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        onClose={() => setSelectedProject(null)}
        ref={dialogRef}
      >
        {selectedProject && (
          <div className="project-dialog-panel">
            <button
              aria-label={t("projects.hideCaseStudy")}
              className="project-dialog-close"
              onClick={() => dialogRef.current?.close()}
              type="button"
            >
              <X aria-hidden="true" size={19} />
            </button>
            <ProjectGallery project={selectedProject} t={t} />
            <div className="project-dialog-body">
              <div className="project-card-meta">
                <span>{t(selectedProject.dateKey)}</span>
                <span>{t("projects.verified")}</span>
              </div>
              <ProjectDetails project={selectedProject} t={t} />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
