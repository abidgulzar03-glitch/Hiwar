export default function ChannelPill({
  channel = "left",
  label,
  className = "",
}) {
  const isLeft = channel === "left";
  const initial = isLeft ? "L" : "R";
  const tone = isLeft ? "green" : "magenta";

  return (
    <span className={`channel-pill channel-pill--${tone} ${className}`}>
      <b>{initial}</b>
      {label}
    </span>
  );
}
