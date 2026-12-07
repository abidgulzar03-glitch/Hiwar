export default function Mark({ size = 22, className = "" }) {
  return (
    <span
      className={`mark ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}
