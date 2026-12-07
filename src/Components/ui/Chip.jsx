export default function Chip({
  children,
  variant,
  channel,
  className = "",
  ...props
}) {
  const classes = [
    "chip",
    variant && `chip--${variant}`,
    channel && `chip--channel`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} data-channel={channel || undefined} {...props}>
      {children}
    </span>
  );
}
