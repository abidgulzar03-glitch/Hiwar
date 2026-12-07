export default function Wave({
  bars = 40,
  tone = "green",
  phase = 0,
  className = "",
}) {
  return (
    <span className={`wave wave--${tone} ${className}`} aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => {
        const h =
          0.25 +
          0.75 *
            Math.abs(
              Math.sin((i + phase) * 0.9) * Math.cos((i + phase) * 0.35),
            );
        return <i key={i} style={{ height: `${Math.round(h * 100)}%` }} />;
      })}
    </span>
  );
}
