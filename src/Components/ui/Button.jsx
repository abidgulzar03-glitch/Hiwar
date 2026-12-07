import Icon from "./Icon";

const VARIANTS = {
  primary: "btn",
  ghost: "btn btn--ghost",
  light: "btn btn--light",
  outline: "btn btn--ghost",
};

export default function Button({
  children,
  variant = "primary",
  href,
  icon,
  iconSize = 16,
  iconFilled = false,
  className = "",
  type = "button",
  ...props
}) {
  const classes = [VARIANTS[variant] || VARIANTS.primary, className]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {icon && <Icon name={icon} size={iconSize} filled={iconFilled} />}
      {children}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
