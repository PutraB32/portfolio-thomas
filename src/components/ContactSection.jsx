import { useState } from "react";
import {
  Check,
  CircleAlert,
  Copy,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useLanguage } from "../i18n/useLanguage.js";

const emailAddress = "putrabhato3917@gmail.com";
const phoneNumber = "081286427780";

export default function ContactSection() {
  const { t } = useLanguage();
  const [emailCopied, setEmailCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);

  async function submitMessage(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${emailAddress}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: new URLSearchParams({
          name: String(formData.get("name") ?? ""),
          email: String(formData.get("email") ?? ""),
          message: String(formData.get("message") ?? ""),
          _subject: "Pesan baru dari portofolio",
          _template: "table",
        }),
      });
      const result = await response.json();
      const sent = result.success === true || result.success === "true";

      if (!response.ok || !sent) {
        throw new Error(
          typeof result.message === "string"
            ? result.message
            : "The contact form service rejected the submission.",
        );
      }

      form.reset();
      setSubmissionStatus({ type: "success", message: t("contact.success") });
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setSubmissionStatus({
        type: "error",
        message: t("contact.sendError"),
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function copyEmail() {
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(emailAddress);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const field = document.createElement("textarea");
      field.value = emailAddress;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      try {
        field.select();
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      } finally {
        field.remove();
      }
    }

    if (copied) {
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    }
  }

  return (
    <section className="contact-section" id="kontak">
      <div className="contact-shell">
        <div className="contact-copy" data-reveal>
          <span className="section-kicker section-kicker-light">
            {t("contact.eyebrow")}
          </span>
          <h2>{t("contact.title")}</h2>
          <p className="contact-description">{t("contact.description")}</p>

          <dl className="contact-details">
            <div className="contact-detail-row">
              <dt>
                <Mail aria-hidden="true" size={17} />
                <span>{t("contact.email")}</span>
              </dt>
              <dd>
                <a href={`mailto:${emailAddress}`}>{emailAddress}</a>
                <button
                  aria-label={t("contact.copyEmail")}
                  className="copy-email-button"
                  onClick={copyEmail}
                  type="button"
                >
                  {emailCopied ? (
                    <Check aria-hidden="true" size={15} />
                  ) : (
                    <Copy aria-hidden="true" size={15} />
                  )}
                  <span>
                    {emailCopied
                      ? t("contact.emailCopied")
                      : t("contact.copyEmail")}
                  </span>
                </button>
              </dd>
            </div>
            <div className="contact-detail-row">
              <dt>
                <svg aria-hidden="true" fill="currentColor" height="17" width="17">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#github-icon`} />
                </svg>
                <span>{t("contact.github")}</span>
              </dt>
              <dd>
                <a
                  href="https://github.com/PutraB32"
                  rel="noreferrer"
                  target="_blank"
                >
                  github.com/PutraB32
                </a>
              </dd>
            </div>
            <div className="contact-detail-row">
              <dt>
                <Phone aria-hidden="true" size={17} />
                <span>{t("contact.phone")}</span>
              </dt>
              <dd>
                <a href={`tel:${phoneNumber.replaceAll(" ", "")}`}>
                  {phoneNumber}
                </a>
              </dd>
            </div>
            <div className="contact-detail-row">
              <dt>
                <MapPin aria-hidden="true" size={17} />
                <span>{t("contact.locationLabel")}</span>
              </dt>
              <dd>{t("contact.location")}</dd>
            </div>
          </dl>
        </div>

        <div className="contact-form-card" data-reveal>
          <form
            action={`https://formsubmit.co/${emailAddress}`}
            className="contact-form"
            method="POST"
            onSubmit={submitMessage}
          >
            <div className="contact-form-heading">
              <span>{t("contact.formEyebrow")}</span>
              <h3>{t("contact.formTitle")}</h3>
            </div>

            {submissionStatus && (
              <div
                aria-live={submissionStatus.type === "error" ? "assertive" : "polite"}
                className="contact-notification"
                role={submissionStatus.type === "error" ? "alert" : "status"}
              >
                {submissionStatus.type === "success" ? (
                  <Check aria-hidden="true" size={18} />
                ) : (
                  <CircleAlert aria-hidden="true" size={18} />
                )}
                <span>{submissionStatus.message}</span>
              </div>
            )}

            <div className="contact-field">
              <label htmlFor="contact-name">{t("contact.nameLabel")}</label>
              <input
                autoComplete="name"
                id="contact-name"
                name="name"
                placeholder={t("contact.namePlaceholder")}
                required
                type="text"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">{t("contact.emailLabel")}</label>
              <input
                autoComplete="email"
                id="contact-email"
                name="email"
                placeholder="name@company.com"
                required
                type="email"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">
                {t("contact.messageLabel")}
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder={t("contact.messagePlaceholder")}
                required
                rows="4"
              />
            </div>

            <button
              className="contact-submit"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? t("contact.sending") : t("contact.send")}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
