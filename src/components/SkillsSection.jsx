import {
  Bot,
  Braces,
  CheckCircle2,
  Code2,
  Database,
  UsersRound,
} from "lucide-react";
import { useLanguage } from "../i18n/useLanguage.js";
import astronautImage from "../assets/astronaut.svg";
import asteroidImage from "../assets/Batu .png";
import antigravityLogo from "../assets/tech-logos/antigravity.svg";
import canvaLogo from "../assets/tech-logos/canva.svg";
import claudeLogo from "../assets/tech-logos/claude.svg";
import cssLogo from "../assets/tech-logos/css.svg";
import excelLogo from "../assets/tech-logos/excel.svg";
import figmaLogo from "../assets/tech-logos/figma.svg";
import geminiLogo from "../assets/tech-logos/gemini.svg";
import googleColabLogo from "../assets/tech-logos/google-colab.svg";
import googleStitchLogo from "../assets/tech-logos/google-stitch.svg";
import gptLogo from "../assets/tech-logos/gpt.svg";
import htmlLogo from "../assets/tech-logos/html.svg";
import laragonLogo from "../assets/tech-logos/laragon.svg";
import laravelLogo from "../assets/tech-logos/laravel.svg";
import midtransLogo from "../assets/tech-logos/midtrans.svg";
import mysqlLogo from "../assets/tech-logos/mysql.svg";
import phpLogo from "../assets/tech-logos/php.svg";
import powerBiLogo from "../assets/tech-logos/power-bi.svg";
import pythonLogo from "../assets/tech-logos/python.svg";
import sqlLogo from "../assets/tech-logos/sql.svg";
import tailwindCssLogo from "../assets/tech-logos/tailwindcss.svg";
import vueLogo from "../assets/tech-logos/vue.svg";
import visualStudioCodeLogo from "../assets/tech-logos/visual-studio-code.svg";

const webOverviewSkills = [
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Vue.js",
  "MySQL",
  "Laravel",
  "Laragon",
  "Visual Studio Code",
  "Canva",
  "Figma",
  "Midtrans",
];
const dataOverviewSkills = ["Excel", "Google Colab", "Power BI"];
const languageOverviewSkills = ["PHP", "Python", "SQL"];
const aiAgentOverviewSkills = [
  "Gemini",
  "Claude",
  "GPT",
  "Google Stitch",
  "Antigravity",
];
const softSkillCards = [
  {
    Icon: Braces,
    titleKey: "skills.softProblemTitle",
    descriptionKey: "skills.softProblemDescription",
  },
  {
    Icon: CheckCircle2,
    titleKey: "skills.softCriticalTitle",
    descriptionKey: "skills.softCriticalDescription",
  },
  {
    Icon: Database,
    titleKey: "skills.softAnalysisTitle",
    descriptionKey: "skills.softAnalysisDescription",
  },
  {
    Icon: UsersRound,
    titleKey: "skills.softCollaborationTitle",
    descriptionKey: "skills.softCollaborationDescription",
  },
  {
    Icon: Bot,
    titleKey: "skills.softCommunicationTitle",
    descriptionKey: "skills.softCommunicationDescription",
  },
  {
    Icon: Code2,
    titleKey: "skills.softAdaptationTitle",
    descriptionKey: "skills.softAdaptationDescription",
  },
];
const overviewSkillLogos = {
  HTML: { src: htmlLogo },
  CSS: { src: cssLogo },
  "Tailwind CSS": { src: tailwindCssLogo },
  "Vue.js": { src: vueLogo },
  "Visual Studio Code": { src: visualStudioCodeLogo },
  Canva: { src: canvaLogo },
  Figma: { src: figmaLogo },
  PHP: { src: phpLogo },
  MySQL: { src: mysqlLogo },
  Laravel: { src: laravelLogo },
  Laragon: { src: laragonLogo },
  Midtrans: { src: midtransLogo, cropWordmark: true },
  Python: { src: pythonLogo },
  Excel: { src: excelLogo },
  "Google Colab": { src: googleColabLogo },
  "Power BI": { src: powerBiLogo },
  SQL: { src: sqlLogo },
  Gemini: { src: geminiLogo },
  Claude: { src: claudeLogo },
  GPT: { src: gptLogo },
  "Google Stitch": { src: googleStitchLogo },
  Antigravity: { src: antigravityLogo },
};

function SkillPills({ skills, tone = "blue" }) {
  return (
    <ul className={`bento-skill-list bento-skill-list-${tone}`}>
      {skills.map((skill) => {
        const logo = overviewSkillLogos[skill];

        return (
          <li key={skill}>
            {logo.src ? (
              logo.cropWordmark ? (
                <span className="bento-skill-logo-crop" aria-hidden="true">
                  <img src={logo.src} alt="" />
                </span>
              ) : (
                <img
                  className="bento-skill-logo"
                  src={logo.src}
                  alt=""
                  aria-hidden="true"
                />
              )
            ) : (
              <span className="bento-skill-mark" aria-hidden="true">
                {logo.mark}
              </span>
            )}
            <span>{skill}</span>
          </li>
        );
      })}
    </ul>
  );
}

function SkillCardAsteroids({ variant }) {
  return (
    <div
      aria-hidden="true"
      className={`skill-card-asteroids skill-card-asteroids-${variant}`}
    >
      <img className="skill-asteroid-large" src={asteroidImage} alt="" />
      <img className="skill-asteroid-medium" src={asteroidImage} alt="" />
      <img className="skill-asteroid-small" src={asteroidImage} alt="" />
    </div>
  );
}

function SkillOverviewCards({ t }) {
  return (
    <>
      <h3 className="skills-subsection-title">{t("skills.hardTitle")}</h3>
      <div className="skill-overview-grid">
        <article
          className="bento-card bento-card-skill spotlight-card"
          data-hover-card
          data-reveal-item
          data-spotlight
        >
          <SkillCardAsteroids variant="web" />
          <div className="bento-card-title-row">
            <div className="bento-icon bento-icon-navy">
              <Code2 aria-hidden="true" size={20} />
            </div>
            <div>
              <h3>{t("skills.webToolsTitle")}</h3>
              <p>{t("about.webSubtitle")}</p>
            </div>
          </div>
          <SkillPills skills={webOverviewSkills} />
          <p className="bento-skill-description">
            {t("skills.webDescription")}
          </p>
        </article>

        <article
          className="bento-card bento-card-skill spotlight-card"
          data-hover-card
          data-reveal-item
          data-spotlight
        >
          <SkillCardAsteroids variant="data" />
          <div className="bento-card-title-row">
            <div className="bento-icon bento-icon-sky">
              <Database aria-hidden="true" size={20} />
            </div>
            <div>
              <h3>{t("skills.dataToolsTitle")}</h3>
              <p>{t("about.dataSubtitle")}</p>
            </div>
          </div>
          <SkillPills skills={dataOverviewSkills} tone="sky" />
          <p className="bento-skill-description">
            {t("skills.dataDescription")}
          </p>
        </article>

        <article
          className="bento-card bento-card-skill spotlight-card"
          data-hover-card
          data-reveal-item
          data-spotlight
        >
          <SkillCardAsteroids variant="language" />
          <div className="bento-card-title-row">
            <div className="bento-icon bento-icon-navy">
              <Braces aria-hidden="true" size={20} />
            </div>
            <div>
              <h3>{t("skills.languagesTitle")}</h3>
              <p>{t("skills.languagesSubtitle")}</p>
            </div>
          </div>
          <SkillPills skills={languageOverviewSkills} />
          <p className="bento-skill-description">
            {t("skills.languagesDescription")}
          </p>
        </article>

        <article
          className="bento-card bento-card-skill spotlight-card"
          data-hover-card
          data-reveal-item
          data-spotlight
        >
          <SkillCardAsteroids variant="ai" />
          <div className="bento-card-title-row">
            <div className="bento-icon bento-icon-sky">
              <Bot aria-hidden="true" size={20} />
            </div>
            <div>
              <h3>{t("skills.aiAgentTitle")}</h3>
              <p>{t("skills.aiAgentSubtitle")}</p>
            </div>
          </div>
          <SkillPills skills={aiAgentOverviewSkills} tone="sky" />
          <p className="bento-skill-description">
            {t("skills.aiAgentDescription")}
          </p>
        </article>
      </div>
    </>
  );
}

export default function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section
      data-reveal
      className="skills-section scroll-mt-20"
      id="skills"
    >
      <div aria-hidden="true" className="skills-astronauts">
        <span className="skills-astronaut skills-astronaut-one">
          <img src={astronautImage} alt="" />
        </span>
        <span className="skills-astronaut skills-astronaut-two">
          <img src={astronautImage} alt="" />
        </span>
        <span className="skills-astronaut skills-astronaut-three">
          <img src={astronautImage} alt="" />
        </span>
        <span className="skills-astronaut skills-astronaut-four">
          <img src={astronautImage} alt="" />
        </span>
        <span className="skills-astronaut skills-astronaut-five">
          <img src={astronautImage} alt="" />
        </span>
        <span className="skills-astronaut skills-astronaut-six">
          <img src={astronautImage} alt="" />
        </span>
      </div>
      <div className="skills-shell">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#2563eb]">
              {t("skills.eyebrow")}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0b1f3a] md:text-4xl">
              {t("skills.title")}
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#585961]">
              {t("skills.description")}
            </p>
          </div>
        </div>

        <SkillOverviewCards t={t} />

        <article
          className="bento-card bento-card-skill spotlight-card soft-skills-card"
          data-hover-card
          data-reveal-item
          data-spotlight
        >
          <div className="bento-card-title-row">
            <div className="bento-icon bento-icon-sky">
              <UsersRound aria-hidden="true" size={20} />
            </div>
            <div>
              <h3>{t("skills.softTitle")}</h3>
            </div>
          </div>
          <ul className="bento-skill-detail-list">
            {softSkillCards.map((skill) => (
              <li key={skill.titleKey}>
                <strong>{t(skill.titleKey)}</strong>
                <span>{t(skill.descriptionKey)}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
