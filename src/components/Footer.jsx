import { useLanguage } from "../i18n/useLanguage.js";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-meta">
          <p>{t("footer.copyright")}</p>
          <p className="site-footer-status">{t("footer.status")}</p>
        </div>
      </div>
    </footer>
  );
}
