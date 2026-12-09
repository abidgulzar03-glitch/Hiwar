export default function Chip({
  as: Tag = "span",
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
    <Tag className={classes} data-channel={channel || undefined} {...props}>
      {children}
    </Tag>
  );
}
