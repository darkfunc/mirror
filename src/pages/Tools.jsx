import { Lock } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import ScreenTimeTool from "../components/tools/ScreenTimeTool.jsx";
import PhishingQuiz from "../components/tools/PhishingQuiz.jsx";
import PrivacyChecklist from "../components/tools/PrivacyChecklist.jsx";
import DetoxPlanner from "../components/tools/DetoxPlanner.jsx";

const tools = [
  {
    id: "screen-time",
    number: "01",
    title: "Screen-time calculator",
    description:
      "Add up your daily screen time and see what it becomes over a week, a month and a year.",
    Component: ScreenTimeTool,
  },
  {
    id: "phishing",
    number: "02",
    title: "Scam message quiz",
    description:
      "Read five made-up messages and decide which ones are trying to trick you.",
    Component: PhishingQuiz,
  },
  {
    id: "privacy",
    number: "03",
    title: "Privacy checklist",
    description:
      "Go through eight settings and habits that protect your accounts and information.",
    Component: PrivacyChecklist,
  },
  {
    id: "detox",
    number: "04",
    title: "Screen-break planner",
    description:
      "Make a small plan for time away from your screen. Keep it simple enough to do.",
    Component: DetoxPlanner,
  },
];

export default function Tools() {
  useDocumentTitle("Tools — MIRROR");

  return (
    <>
      <PageHead
        index="04"
        label="Tools"
        title={
          <>
            Small tools you can use <em>right now.</em>
          </>
        }
        lede="Four simple tools for screen time, scam messages, privacy and screen breaks. Everything runs in your browser."
        meta="4 tools · no sign-up · nothing is sent anywhere"
        image="/images/tools-desk.jpg"
        imageAlt="A person working with charts, a laptop and a notebook."
      />

      <section className="section section--tight">
        <div className="container">
          <div className="callout tools__note">
            <p className="callout__title">
              <Lock size={14} aria-hidden="true" />
              Your privacy
            </p>
            <p>
              Nothing you type is sent anywhere. Your answers and ticks stay in
              this browser only.
            </p>
          </div>

          <nav className="tool-nav" aria-label="Tools on this page">
            <p className="tool-nav__title">On this page</p>
            <ul>
              {tools.map((tool) => (
                <li key={tool.id}>
                  <a href={`#${tool.id}`}>
                    <span>{tool.number}</span>
                    {tool.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="tool-panels">
            {tools.map((tool) => (
              <section className="tool-panel" id={tool.id} key={tool.id}>
                <header className="tool-panel__head">
                  <span className="tool-panel__number">{tool.number}</span>
                  <div>
                    <h2 className="tool-panel__title">{tool.title}</h2>
                    <p className="tool-panel__desc">{tool.description}</p>
                  </div>
                </header>
                <tool.Component />
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
