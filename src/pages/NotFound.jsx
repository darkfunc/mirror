import Button from "../components/Button.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function NotFound() {
  useDocumentTitle("Page not found — MIRROR");

  return (
    <section className="not-found">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          404 — Nothing here
        </p>
        <h1 className="not-found__title">
          This page is not <em>here.</em>
        </h1>
        <p className="lede">
          The link may be old or incomplete. The rest of MIRROR is still waiting.
        </p>
        <Button to="/">Go home</Button>
      </div>
    </section>
  );
}
