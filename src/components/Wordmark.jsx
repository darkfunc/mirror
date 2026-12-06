import { Link } from "react-router-dom";

export default function Wordmark({ tone = "ink" }) {
  return (
    <Link
      to="/"
      className={`wordmark wordmark--${tone}`}
      aria-label="MIRROR — home"
    >
      <span className="wordmark__icon" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          focusable="false"
        >
          <ellipse cx="12" cy="8.5" rx="6" ry="7.5" />
          <path d="M12 16v3.5" />
          <path d="M8.5 19.5h7" />
          <path d="M9.6 5.7a4.3 4.3 0 0 1 3.2-1.6" opacity="0.5" />
        </svg>
      </span>
      <span className="wordmark__text">
        MIRROR<span className="wordmark__dot">.</span>
      </span>
    </Link>
  );
}
