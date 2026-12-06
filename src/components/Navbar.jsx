import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Wordmark from "./Wordmark.jsx";
import Button from "./Button.jsx";

const links = [
  { to: "/", label: "Home" },
  { to: "/awareness", label: "Learn" },
  { to: "/tools", label: "Tools" },
  { to: "/challenges", label: "Challenges" },
  { to: "/resources", label: "Resources" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    function handlePopState() {
      setOpen(false);
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (!open) return;

    const main = document.getElementById("main");
    const footer = document.querySelector(".footer");

    document.body.classList.add("no-scroll");
    if (main) main.inert = true;
    if (footer) footer.inert = true;
    firstLinkRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("no-scroll");
      if (main) main.inert = false;
      if (footer) footer.inert = false;
    };
  }, [open]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 961px)");
    function handleChange(event) {
      if (event.matches) setOpen(false);
    }
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  function closeMenu() {
    setOpen(false);
    toggleRef.current?.focus();
  }

  return (
    <>
      <header className="site-header">
        <div className="container nav">
          <div className="nav__brand">
            <Wordmark />
          </div>

          <nav className="nav__links" aria-label="Primary">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `nav__link ${isActive ? "is-active" : ""}`.trim()
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/tools" className="nav__cta">
            Try a tool
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => (open ? closeMenu() : setOpen(true))}
          >
            {open ? (
              <X size={19} aria-hidden="true" />
            ) : (
              <Menu size={19} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {open && (
        <div id="mobile-menu" className="mobile-menu">
          <nav aria-label="Mobile">
            <ul className="mobile-menu__list">
              {links.map((link, i) => (
                <li key={link.to}>
                  <NavLink
                    ref={i === 0 ? firstLinkRef : undefined}
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `mobile-menu__link ${isActive ? "is-active" : ""}`.trim()
                    }
                  >
                    <span>{link.label}</span>
                    <span className="mobile-menu__index">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-menu__foot">
            <Button to="/tools" block onClick={() => setOpen(false)}>
              Try a tool
              <ArrowUpRight size={14} aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
