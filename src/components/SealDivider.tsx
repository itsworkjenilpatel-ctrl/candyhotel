import "./SealDivider.css";

function SealDivider() {
  return (
    <div className="seal-divider" role="presentation" aria-hidden="true">
      <span className="seal-line" />
      <span className="seal-mark">
        <svg viewBox="0 0 40 40" width="28" height="28">
          <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1" />
          <text
            x="20"
            y="27"
            textAnchor="middle"
            fontFamily="Playfair Display, serif"
            fontSize="18"
            fill="currentColor"
          >
            C
          </text>
        </svg>
      </span>
      <span className="seal-line" />
    </div>
  );
}

export default SealDivider;
