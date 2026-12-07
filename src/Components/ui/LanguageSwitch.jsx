import Icon from "./Icon";

export default function LanguageSwitch({
  lang = "en",
  onSwitch,
  className = "",
  showIcon = true,
}) {
  const isAr = lang === "ar";
  const label = isAr ? "English" : "العربية";
  const nextLang = isAr ? "en" : "ar";

  return (
    <button
      type="button"
      className={`btn btn--ghost language-switch ${className}`}
      onClick={onSwitch}
      lang={nextLang}
    >
      {showIcon && <Icon name="globe" size={15} />}
      <span lang={nextLang}>{label}</span>
    </button>
  );
}
