import { useEffect, useRef, useState } from "react";
import {
  Award,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import ciscoLogo from "../assets/tech-logos/cisco.svg";
import excelLogo from "../assets/tech-logos/excel.svg";
import powerBiLogo from "../assets/tech-logos/power-bi.svg";
import ccnaCertificatePdf from "../assets/CCNA Sertifikat.pdf";
import dataVisualizationCertificatePdf from "../assets/Emanuel Thomas Jagonaja Putra Bhato - E-Certif SC Data Visualization with Microsoft Excel Myskill.pdf";
import powerBiCertificatePdf from "../assets/Sertifikat Power BI.pdf";
import { useLanguage } from "../i18n/useLanguage.js";

const certificates = [
  {
    id: "ccna",
    titleKey: "ccnaTitle",
    issuerKey: "ccnaIssuer",
    yearKey: "ccnaYear",
    descriptionKey: "ccnaDescription",
    pdfPreviewTitleKey: "pdfPreviewTitle",
    pdf: ccnaCertificatePdf,
    logo: ciscoLogo,
  },
  {
    id: "dataVisualization",
    titleKey: "dataVisualizationTitle",
    issuerKey: "dataVisualizationIssuer",
    descriptionKey: "dataVisualizationDescription",
    pdfPreviewTitleKey: "dataVisualizationPdfPreviewTitle",
    pdf: dataVisualizationCertificatePdf,
    logo: excelLogo,
  },
  {
    id: "powerBi",
    titleKey: "powerBiTitle",
    issuerKey: "powerBiIssuer",
    descriptionKey: "powerBiDescription",
    pdfPreviewTitleKey: "powerBiPdfPreviewTitle",
    pdf: powerBiCertificatePdf,
    logo: powerBiLogo,
  },
];

export default function CertificatesSection() {
  const { t } = useLanguage();
  const [selectedCertificateId, setSelectedCertificateId] = useState(null);
  const [manualOffset, setManualOffset] = useState(0);
  const dialogRef = useRef(null);
  const trackRef = useRef(null);
  const viewportRef = useRef(null);
  const selectedCertificate = certificates.find(
    (certificate) => certificate.id === selectedCertificateId,
  );

  const shiftCertificates = (direction) => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    const group = track?.querySelector(".certificates-track-group");
    const firstCard = group?.querySelector(".certificate-card");

    if (!track || !viewport || !group || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(group).columnGap);
    const step = firstCard.getBoundingClientRect().width + (Number.isFinite(gap) ? gap : 0);
    const maxOffset = Math.max(0, group.scrollWidth - viewport.clientWidth);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setManualOffset((offset) =>
        Math.max(-maxOffset, Math.min(0, offset - direction * step)),
      );
      return;
    }

    const animation = track
      .getAnimations()
      .find((item) => item.animationName === "certificates-scroll");
    const duration = animation?.effect?.getTiming().duration;
    const groupWidth = group.getBoundingClientRect().width;

    if (animation && typeof duration === "number" && groupWidth > 0) {
      const currentTime = Number(animation.currentTime ?? 0);
      const timeStep = (duration * step) / groupWidth;
      animation.currentTime =
        (((currentTime + direction * timeStep) % duration) + duration) % duration;
      setManualOffset(0);
      return;
    }

    setManualOffset((offset) =>
      Math.max(-maxOffset, Math.min(0, offset - direction * step)),
    );
  };

  useEffect(() => {
    const dialog = dialogRef.current;

    if (selectedCertificate && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedCertificate]);

  return (
    <section className="certificates-section" id="certificates">
      <div className="certificates-shell">
        <header className="certificates-header" data-reveal>
          <div>
            <span className="section-kicker">{t("certificates.eyebrow")}</span>
            <h2>{t("certificates.title")}</h2>
            <p>{t("certificates.description")}</p>
          </div>
        </header>

        <div className="certificates-carousel">
          <button
            aria-label={t("certificates.previous")}
            className="certificate-carousel-control"
            onClick={() => shiftCertificates(-1)}
            type="button"
          >
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <div className="certificates-grid" ref={viewportRef}>
            <div
              className="certificates-track"
              ref={trackRef}
              style={{ "--certificate-manual-offset": `${manualOffset}px` }}
            >
            {[false, true].map((isDuplicate) => (
              <div
                aria-hidden={isDuplicate}
                className="certificates-track-group"
                inert={isDuplicate}
                key={isDuplicate ? "duplicate" : "original"}
              >
                {certificates.map((certificate) => (
                  <button
                    aria-controls="certificate-details-dialog"
                    aria-haspopup="dialog"
                    className="certificate-card"
                    data-hover-card
                    data-reveal-item
                    data-spotlight
                    key={certificate.id}
                    onClick={() => setSelectedCertificateId(certificate.id)}
                    type="button"
                  >
                    <span className="certificate-card-art" aria-hidden="true">
                      <img src={certificate.logo} alt="" />
                      <span>{t(`certificates.${certificate.titleKey}`)}</span>
                    </span>
                    <span className="certificate-card-content">
                      <span className="certificate-type">
                        <Award aria-hidden="true" size={14} />
                        {t("certificates.training")}
                        {certificate.yearKey &&
                          ` · ${t(`certificates.${certificate.yearKey}`)}`}
                      </span>
                      <strong>
                        {t(`certificates.${certificate.titleKey}`)}
                      </strong>
                      <span>{t(`certificates.${certificate.issuerKey}`)}</span>
                      <span className="certificate-open-hint">
                        {t("certificates.viewDetails")}
                        <ArrowUpRight aria-hidden="true" size={15} />
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            ))}
            </div>
          </div>
          <button
            aria-label={t("certificates.next")}
            className="certificate-carousel-control"
            onClick={() => shiftCertificates(1)}
            type="button"
          >
            <ChevronRight aria-hidden="true" size={20} />
          </button>
        </div>
      </div>

      <dialog
        aria-labelledby="certificate-dialog-title"
        className="certificate-dialog"
        id="certificate-details-dialog"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        onClose={() => setSelectedCertificateId(null)}
        ref={dialogRef}
      >
        {selectedCertificate && (
          <div className="certificate-dialog-panel">
            <button
              aria-label={t("certificates.closeDetails")}
              className="project-dialog-close"
              onClick={() => dialogRef.current?.close()}
              type="button"
            >
              <X aria-hidden="true" size={19} />
            </button>

            <iframe
              className="certificate-pdf-preview"
              src={selectedCertificate.pdf}
              title={t(
                `certificates.${selectedCertificate.pdfPreviewTitleKey}`,
              )}
            />

            <div className="certificate-dialog-body">
              <span className="certificate-type">
                <Award aria-hidden="true" size={14} />
                {t("certificates.training")}
              </span>
              <h2 id="certificate-dialog-title">
                {t(`certificates.${selectedCertificate.titleKey}`)}
              </h2>
              <dl className="certificate-details">
                <div>
                  <dt>{t("certificates.certificationLabel")}</dt>
                  <dd>{t(`certificates.${selectedCertificate.titleKey}`)}</dd>
                </div>
                <div>
                  <dt>{t("certificates.issuerLabel")}</dt>
                  <dd>{t(`certificates.${selectedCertificate.issuerKey}`)}</dd>
                </div>
                <div>
                  <dt>{t("certificates.descriptionLabel")}</dt>
                  <dd>
                    {t(`certificates.${selectedCertificate.descriptionKey}`)}
                  </dd>
                </div>
              </dl>
              <a
                className="certificate-pdf-link"
                href={selectedCertificate.pdf}
                rel="noreferrer"
                target="_blank"
              >
                {t("certificates.openPdf")}
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
