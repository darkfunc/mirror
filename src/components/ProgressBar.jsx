
export default function ProgressBar({
  value,
  max = 100,
  label,
  tone = "ink",
}) {
  const safeMax = max > 0 ? max : 1;
  const percent = Math.min(100, Math.max(0, (value / safeMax) * 100));
  const rounded = Math.round(percent);

  return (
    <div className={`progress progress--${tone}`}>
      {label && (
        <div className="progress__head">
          <span>{label}</span>
        </div>
      )}
      <div
        className="progress__track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={rounded}
        aria-label={label || "Progress"}
      >
        <span className="progress__fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
