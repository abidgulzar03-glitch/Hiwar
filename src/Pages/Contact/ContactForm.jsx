import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button, Icon } from "../../Components/ui";
import "./ContactForm.css";

const TOPICS = ["support", "business", "press", "other"];
const REPLY_LANGS = [
  { value: "en", label: "English", lang: "en" },
  { value: "ar", label: "العربية", lang: "ar" },
];

async function sendMessage(data) {
  alert(JSON.stringify(data, null, 2));
}

export default function ContactForm() {
  const { t, i18n } = useTranslation();
  const [status, setStatus] = useState("idle");
  const key = "contact.form";
  const defaultReply = i18n.language?.startsWith("ar") ? "ar" : "en";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await sendMessage(Object.fromEntries(new FormData(form)));
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <form
      className="contact-form"
      data-aos="fade-up"
      data-aos-delay="100"
      onSubmit={handleSubmit}
    >
      <div className="contact-form__grid">
        <div className="field">
          <label htmlFor="cf-name">{t(`${key}.name`)}</label>
          <input
            id="cf-name"
            className="input"
            name="name"
            autoComplete="name"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="cf-email">{t(`${key}.email`)}</label>
          <input
            id="cf-email"
            className="input"
            type="email"
            name="email"
            autoComplete="email"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="cf-phone">{t(`${key}.phone`)}</label>
          <div className="contact-form__phone" dir="ltr">
            <span>+961</span>
            <input
              id="cf-phone"
              type="tel"
              name="phone"
              autoComplete="tel-national"
              placeholder="70 123 456"
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="cf-topic">{t(`${key}.topic`)}</label>
          <div className="contact-form__select">
            <select id="cf-topic" className="select" name="topic">
              {TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {t(`${key}.topics.${topic}`)}
                </option>
              ))}
            </select>
            <Icon name="chevronDown" size={16} />
          </div>
        </div>
      </div>

      <fieldset className="field contact-form__reply">
        <legend>{t(`${key}.reply`)}</legend>
        <div className="contact-form__pills">
          {REPLY_LANGS.map((l) => (
            <label className="contact-form__pill" key={l.value}>
              <input
                type="radio"
                name="replyLanguage"
                value={l.value}
                defaultChecked={l.value === defaultReply}
              />
              <span className="contact-form__dot" aria-hidden="true" />
              <span lang={l.lang}>{l.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="cf-message">{t(`${key}.message`)}</label>
        <textarea
          id="cf-message"
          className="textarea"
          name="message"
          rows={5}
          required
        />
      </div>

      <label className="contact-form__consent">
        <input type="checkbox" name="consent" required />
        <span className="contact-form__box" aria-hidden="true">
          <Icon name="check" size={12} />
        </span>
        <span>{t(`${key}.consent`)}</span>
      </label>

      <Button
        type="submit"
        className="contact-form__send"
        disabled={status === "sending"}
      >
        {t(`${key}.send`)}
      </Button>

      <p className="contact-form__status" role="status" key={status}>
        {(status === "sent" || status === "error") && t(`${key}.${status}`)}
      </p>
    </form>
  );
}
