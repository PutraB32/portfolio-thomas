import {
  ArrowUpRight,
  Cpu,
  UserRoundCheck,
} from "lucide-react";
import { useLanguage } from "../i18n/useLanguage.js";
import fireMeteorImage from "../assets/Batu Api.png";
import planeImage from "../assets/Pesawat.png";

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section className="bento-section" id="tentang-saya">
      <div aria-hidden="true" className="about-meteor-scene">
        <span className="about-meteor about-meteor-one">
          <img src={fireMeteorImage} alt="" />
          <span className="about-meteor-explosion" />
        </span>
        <span className="about-meteor about-meteor-two">
          <img src={fireMeteorImage} alt="" />
          <span className="about-meteor-explosion" />
        </span>
        <span className="about-meteor about-meteor-three">
          <img src={fireMeteorImage} alt="" />
          <span className="about-meteor-explosion" />
        </span>
        <span className="about-meteor about-meteor-four">
          <img src={fireMeteorImage} alt="" />
          <span className="about-meteor-explosion" />
        </span>
        <span className="about-meteor about-meteor-five">
          <img src={fireMeteorImage} alt="" />
          <span className="about-meteor-explosion" />
        </span>
      </div>
      <div aria-hidden="true" className="section-plane-flight">
        <span className="section-plane-smoke" />
        <img src={planeImage} alt="" />
      </div>
      <div className="bento-shell">
        <header className="bento-heading" data-reveal>
          <span className="section-kicker">{t("about.eyebrow")}</span>
          <h2>{t("about.sectionTitle")}</h2>
        </header>

        <div className="bento-grid">
          <article
            className="bento-card bento-card-about spotlight-card"
            data-hover-card
            data-reveal-item
            data-spotlight
          >
            <div className="bento-icon bento-icon-blue">
              <UserRoundCheck aria-hidden="true" size={21} />
            </div>
            <p className="bento-kicker">{t("about.greeting")}</p>
            <h3 className="bento-name">
              {t("about.name")}, {t("about.degree")}
            </h3>
            <p className="bento-description">{t("about.intro")}</p>

            <div className="bento-facts">
              <div>
                <span>{t("about.educationDate")}</span>
                <strong>{t("about.educationRole")}</strong>
              </div>
            </div>
          </article>

          <article
            className="bento-card bento-card-principle spotlight-card spotlight-card-dark"
            data-hover-card
            data-reveal-item
            data-spotlight
          >
            <div className="bento-icon bento-icon-dark">
              <Cpu aria-hidden="true" size={21} />
            </div>
            <span className="bento-kicker">{t("about.principleLabel")}</span>
            <p className="bento-description">{t("about.statement")}</p>
            <a className="bento-contact-link" href="#kontak">
              {t("about.cta")}
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          </article>

        </div>
      </div>
    </section>
  );
}
