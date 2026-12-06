import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import Wordmark from "./Wordmark.jsx";

const exploreLinks = [
  { to: "/", label: "Home" },
  { to: "/awareness", label: "Learn" },
  { to: "/tools", label: "Tools" },
];

const practiseLinks = [
  { to: "/challenges", label: "Challenges" },
  { to: "/resources", label: "Resources" },
  { to: "/resources#sources", label: "Sources" },
];

const referenceLinks = [
  { to: "/resources", label: "Help contacts" },
  { to: "/awareness#privacy", label: "Privacy basics" },
];

function LinkColumn({ title, links }) {
  return (
    <div>
      <h2 className="footer__col-title">{title}</h2>
      <ul className="footer__links">
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to} className="footer__link">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  function scrollToTop() {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <footer className="footer on-dark">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Wordmark tone="paper" />
            <p className="footer__tagline">Look closer at your online life.</p>
          </div>

          <LinkColumn title="Explore" links={exploreLinks} />
          <LinkColumn title="Practise" links={practiseLinks} />
          <LinkColumn title="More" links={referenceLinks} />
        </div>

        <div className="footer__bottom">
          <p>
            © 2026 by{" "}
            <a
              className="footer__credit"
              href="https://sithika.tech"
              target="_blank"
              rel="noreferrer noopener"
            >
              Sithika Dangampala
            </a>
            . All rights reserved.
          </p>
          <button type="button" className="footer__top-link" onClick={scrollToTop}>
            Back to top
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
