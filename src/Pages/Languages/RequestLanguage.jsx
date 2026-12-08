import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./RequestLanguage.css";

export default function RequestLanguage() {
  const { t } = useTranslation();
  const [setStatus] = useState("idle");
  const key = "languagesPage.request";

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const language = formData.get("language");
    const email = formData.get("email");

    alert(
      `Language Request Submitted Successfully!\n\nLanguage: ${language}\nEmail: ${email || "Not provided"}`,
    );

    form.reset();
    setStatus("sent");
  };

  return (
    <section className="request-lang">
      <div className="container">
        <div className="request-lang__box">
          <div>
            <h2 className="request-lang__title">{t(`${key}.title`)}</h2>

            <p className="request-lang__text">{t(`${key}.text`)}</p>
          </div>

          <form className="request-lang__form" onSubmit={handleSubmit}>
            <input
              className="input"
              name="language"
              required
              placeholder={t(`${key}.language`)}
              aria-label={t(`${key}.language`)}
            />

            <input
              className="input"
              type="email"
              name="email"
              placeholder={t(`${key}.email`)}
              aria-label={t(`${key}.email`)}
            />

            <button type="submit" className="btn">
              {t(`${key}.send`)}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
