import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import heroPortrait from "../assets/Potret_Formal_Pria_Bersetelan_Hitam-removebg-preview.png";
import earthImage from "../assets/planets/earth.svg";
import jupiterImage from "../assets/planets/jupiter.svg";
import marsImage from "../assets/planets/mars.svg";
import { useLanguage } from "../i18n/useLanguage.js";

export default function HeroSection() {
  const { t } = useLanguage();
  const roles = t("hero.roles");
  const roleList = Array.isArray(roles) ? roles : [t("hero.focusTitle")];
  const [typedRole, setTypedRole] = useState("");

  useEffect(() => {
    if (!roleList.length) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      setTypedRole(roleList[0]);
      return undefined;
    }

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timeoutId;
    setTypedRole("");

    function typeNextCharacter() {
      const currentRole = roleList[roleIndex];
      characterIndex += deleting ? -1 : 1;
      setTypedRole(currentRole.slice(0, characterIndex));

      let delay = deleting ? 38 : 72;
      if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        delay = 1500;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roleList.length;
        delay = 320;
      }

      timeoutId = window.setTimeout(typeNextCharacter, delay);
    }

    timeoutId = window.setTimeout(typeNextCharacter, 180);
    return () => window.clearTimeout(timeoutId);
  }, [roleList]);

  return (
    <section className="portfolio-hero" id="home">
      <div className="hero-glow hero-glow-top" aria-hidden="true" />
      <div className="hero-glow hero-glow-bottom" aria-hidden="true" />
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="hero-status-dot" aria-hidden="true" />
            {t("hero.available")}
          </p>

          <h1 className="hero-name">
            <span>{t("hero.nameShort")}</span>
          </h1>

          <div
            aria-label={t("hero.name")}
            className="hero-typewriter"
          >
            <span>{typedRole}</span>
            <span aria-hidden="true" className="typewriter-cursor" />
          </div>

          <div className="hero-actions">
            <a className="hero-primary-cta" href="#projects">
              <span>{t("hero.viewProjects")}</span>
              <ArrowDownRight aria-hidden="true" size={17} />
            </a>
            <a className="hero-secondary-cta" href="#skills">
              <span>{t("hero.explore")}</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>

        </div>

        <figure className="hero-visual">
          <div aria-hidden="true" className="hero-orbit hero-orbit-outer">
            <img
              className="hero-orbit-outer-planet"
              src={jupiterImage}
              alt=""
            />
          </div>
          <div aria-hidden="true" className="hero-orbit hero-orbit-inner">
            <img className="hero-orbit-point" src={earthImage} alt="" />
          </div>
          <div aria-hidden="true" className="hero-orbit hero-orbit-planet">
            <div className="hero-orbit-satellite-track">
              <img className="hero-orbit-satellite" src={marsImage} alt="" />
            </div>
          </div>
          <div aria-hidden="true" className="hero-photo-halo" />
          <div className="hero-photo-frame">
            <img
              alt={t("hero.imageAlt")}
              className="hero-portrait"
              src={heroPortrait}
            />
          </div>

        </figure>
      </div>
    </section>
  );
}
