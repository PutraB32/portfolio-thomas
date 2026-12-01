import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { useLanguage } from "../i18n/useLanguage.js";
import profilePhoto from "../assets/Potret_Formal_Pria_Bersetelan_Hitam-removebg-preview.png";
import cvPdf from "../assets/CV-Emanuel-Thomas-ATS.pdf?no-inline";

const navigationLinks = [
  { key: "about", href: "#tentang-saya" },
  { key: "skills", href: "#skills" },
  { key: "projects", href: "#projects" },
  { key: "certificates", href: "#certificates" },
  { key: "contact", href: "#kontak" },
];

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("tentang-saya");

  useEffect(() => {
    function updateActiveSection() {
      const header = document.querySelector("header");
      const activationLine = window.scrollY + (header?.offsetHeight ?? 64) + 48;
      let currentSection = "tentang-saya";

      for (const link of navigationLinks) {
        const section = document.getElementById(link.href.slice(1));
        if (!section) continue;

        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        if (sectionTop <= activationLine) currentSection = link.href.slice(1);
      }

      const atPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atPageBottom) currentSection = "kontak";

      setActiveSection(currentSection);
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <>
      <header className="site-header">
        <div className="site-nav">
          <a
            className="site-brand"
            href="#home"
            onClick={closeMobileMenu}
          >
            <span
              aria-hidden="true"
              className="site-brand-mark site-brand-avatar"
            >
              <img src={profilePhoto} alt="" />
            </span>
            <span className="site-brand-name">
              Putra<span>Bhato</span>
            </span>
          </a>

          <nav aria-label={t("nav.primary")} className="site-nav-links">
            {navigationLinks.map((link) => (
              <a
                aria-current={
                  activeSection === link.href.slice(1) ? "location" : undefined
                }
                className={
                  activeSection === link.href.slice(1) ? "is-active" : ""
                }
                href={link.href}
                key={link.href}
                onClick={closeMobileMenu}
              >
                {t(`nav.${link.key}`)}
              </a>
            ))}
          </nav>

          <div className="site-nav-actions">
            <div
              aria-label={t("nav.language")}
              className="language-toggle"
              role="group"
            >
              <button
                aria-label="Bahasa Indonesia"
                aria-pressed={language === "id"}
                className={language === "id" ? "is-active" : ""}
                onClick={() => setLanguage("id")}
                type="button"
              >
                ID
              </button>
              <button
                aria-label="English"
                aria-pressed={language === "en"}
                className={language === "en" ? "is-active" : ""}
                onClick={() => setLanguage("en")}
                type="button"
              >
                EN
              </button>
            </div>

            <a
              aria-label={t("nav.cv")}
              className="download-cv"
              download="CV-Emanuel-Thomas-ATS.pdf"
              href={cvPdf}
            >
              <Download aria-hidden="true" size={15} />
              <span className="download-cv-full">{t("nav.cv")}</span>
              <span className="download-cv-short">CV</span>
            </a>

            <button
              aria-controls="mobile-navigation"
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen ? t("nav.closeMenu") : t("nav.openMenu")
              }
              className="mobile-menu-button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              type="button"
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <nav
          aria-label={t("nav.primary")}
          className={`mobile-navigation ${mobileMenuOpen ? "is-open" : ""}`}
          id="mobile-navigation"
        >
          {navigationLinks.map((link) => (
            <a
              className={
                activeSection === link.href.slice(1) ? "is-active" : ""
              }
              href={link.href}
              key={link.href}
              onClick={closeMobileMenu}
            >
              {t(`nav.${link.key}`)}
            </a>
          ))}
          <a
            aria-label={t("nav.cv")}
            className="mobile-download-cv"
            download="CV-Emanuel-Thomas-ATS.pdf"
            href={cvPdf}
            onClick={closeMobileMenu}
          >
            <Download aria-hidden="true" size={16} />
            {t("nav.cv")}
          </a>
        </nav>
      </header>
      <div className="site-nav-spacer" aria-hidden="true" />
    </>
  );
}
