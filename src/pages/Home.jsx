import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  ExternalLink,
  Minus,
} from "lucide-react";
import Button from "../components/Button.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Reveal from "../components/Reveal.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import "../styles/home.css";

const topics = [
  {
    id: "footprints",
    title: "Your digital footprint",
    desc: "What you post can stay online, even after you delete it.",
  },
  {
    id: "cyberbullying",
    title: "Cyberbullying",
    desc: "What to do if someone is mean online, and how to help a friend.",
  },
  {
    id: "misinformation",
    title: "Fake news",
    desc: "A simple way to check a story before you share it.",
  },
  {
    id: "privacy",
    title: "Privacy and safety",
    desc: "Small settings and habits that keep your information safer.",
  },
  {
    id: "wellbeing",
    title: "Screen time and wellbeing",
    desc: "How to notice when your phone is taking too much of your day.",
  },
];

const tools = [
  {
    name: "Screen-time calculator",
    note: "See what your daily screen time adds up to.",
  },
  {
    name: "Scam message quiz",
    note: "Read five made-up messages and spot the tricks.",
  },
  {
    name: "Privacy checklist",
    note: "Go through the settings that matter.",
  },
  {
    name: "Screen-break planner",
    note: "Plan time away from your screen.",
  },
];

const stats = [
  {
    value: "5.5B",
    label:
      "people used the internet in 2024. That is about 68% of the world.",
    source: "ITU, Facts and Figures 2024",
    href: "https://www.itu.int/itu-d/reports/statistics/2024/11/10/ff24-internet-use/",
  },
  {
    value: "8h 39m",
    label:
      "average daily screen media use by US teens aged 13–18, not including schoolwork.",
    source: "Common Sense Media, 2021",
    href: "https://about.commonsensemedia.org/research/reports/common-sense-census-media-use-tweens-and-teens-2021",
  },
  {
    value: "46%",
    label:
      "of US teens aged 13–17 said they had been cyberbullied in some way.",
    source: "Pew Research Center, 2022",
    href: "https://www.pewresearch.org/internet/2022/12/15/teens-and-cyberbullying-2022/",
  },
  {
    value: "6×",
    label:
      "faster: false news spread about six times faster than true news on Twitter, 2006–2017.",
    source: "Vosoughi, Roy & Aral, Science, 2018",
    href: "https://www.science.org/doi/10.1126/science.aap9559",
  },
];

const reasons = [
  {
    title: "What you post can outlive you.",
    text: "A screenshot is a copy. A copy can travel. The internet can keep a version of you that you cannot delete.",
  },
  {
    title: "Feeds are built to keep you watching.",
    text: "Many apps are designed to hold your attention. That does not make them evil. It means you have to choose your time.",
  },
  {
    title: "Anyone can post anything.",
    text: "Checking a story is a skill. You can learn it, and you can get better with practice.",
  },
];

const steps = [
  {
    title: "Learn the basics",
    text: "Read five short guides in plain English. Each one ends with something you can try.",
    to: "/awareness",
    cta: "Read the guides",
  },
  {
    title: "Try a simple tool",
    text: "Use a tool to check a scam message, a privacy setting or your screen time.",
    to: "/tools",
    cta: "Open the tools",
  },
  {
    title: "Try one small change",
    text: "Take a challenge at your own pace. You do not have to change everything at once.",
    to: "/challenges",
    cta: "Open the challenges",
  },
];

export default function Home() {
  useDocumentTitle("MIRROR — Look closer at your online life");

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow hero__eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              A simple guide to online life
            </p>

            <h1 className="hero__title">
              MIRROR<span className="hero__period">.</span>
            </h1>

            <p className="hero__tagline">Look closer at your online life.</p>

            <p className="hero__lede">
              Check your habits, learn what to watch for, and try one small
              change. You do not have to change everything at once.
            </p>

            <div className="hero__actions">
              <Button to="/awareness">
                Read the guides
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
              <Button to="/tools" variant="ghost">
                Try a tool
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
            </div>
          </div>

          <figure className="hero__figure">
            <img
              className="hero__image"
              src="/images/hero-mirror.jpg"
              alt="A round mirror in a calm, simple room."
              width="1200"
              height="1600"
              fetchPriority="high"
            />
            <figcaption className="hero__caption">
              <span className="hero__caption-rule" aria-hidden="true" />
              A mirror does not tell you who to be. It helps you see where you
              are.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section idea" id="the-idea">
        <div className="container">
          <Reveal>
            <SectionTitle
              index="01"
              eyebrow="The idea"
              title={
                <>
                  Digital resilience is not about <em>logging off.</em>
                </>
              }
            />
          </Reveal>

          <div className="idea__grid">
            <Reveal className="idea__statement">
              <p className="idea__lead">
                It means staying curious, careful and kind online. It also means
                knowing how to get help when something goes wrong.
              </p>
              <p>
                MIRROR is not a test. There is no perfect score. It is a place to
                see your habits more clearly and choose what to change.
              </p>
              <p className="idea__signature">A mirror, not a scorecard.</p>
            </Reveal>

            <Reveal delay={100} className="idea__lists">
              <div className="idea__list">
                <h3 className="idea__list-title">
                  <Check size={15} aria-hidden="true" />
                  It looks like
                </h3>
                <ul>
                  <li>Noticing how a feed makes you feel.</li>
                  <li>Pausing before you share something.</li>
                  <li>Checking a story before you pass it on.</li>
                  <li>Asking for help when something goes wrong.</li>
                </ul>
              </div>
              <div className="idea__list">
                <h3 className="idea__list-title">
                  <Minus size={15} aria-hidden="true" />
                  It is not
                </h3>
                <ul>
                  <li>Never using the internet.</li>
                  <li>Being perfect all the time.</li>
                  <li>A one-time lesson.</li>
                  <li>Something you have to do alone.</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--dark why" id="why">
        <div className="container on-dark">
          <Reveal>
            <SectionTitle
              index="02"
              eyebrow="Why it matters"
              title={
                <>
                  The internet remembers. <em>You can still choose.</em>
                </>
              }
              lede="Digital resilience is not a special talent. It is a set of small choices you make in normal moments."
            />
          </Reveal>

          <div className="why__rows">
            {reasons.map((reason, i) => (
              <Reveal key={reason.title} className="why__row" delay={i * 70}>
                <span className="why__index">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="why__title">{reason.title}</h3>
                <p className="why__text">{reason.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="why__note">
            <span className="why__note-rule" aria-hidden="true" />
            <p>None of this needs perfection. It needs attention.</p>
          </Reveal>
        </div>
      </section>

      <section className="section" id="awareness-preview">
        <div className="container">
          <Reveal>
            <SectionTitle
              index="03"
              eyebrow="Learn"
              title={
                <>
                  Five things worth <em>knowing.</em>
                </>
              }
              lede="Each guide is short. It explains what happens and gives you something you can do."
            />
          </Reveal>

          <ul className="topic-list">
            {topics.map((topic, i) => (
              <li key={topic.id}>
                <Link to={`/awareness#${topic.id}`} className="topic-row">
                  <span className="topic-row__index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="topic-row__title">{topic.title}</h3>
                  <span className="topic-row__desc">{topic.desc}</span>
                  <span className="topic-row__arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="section-foot">
            <Button to="/awareness" variant="ghost">
              Read all five guides
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <section className="section section--tight" id="tools-preview">
        <div className="container">
          <Reveal>
            <SectionTitle
              index="04"
              eyebrow="Tools"
              title={
                <>
                  Small tools for a <em>clearer view.</em>
                </>
              }
              lede="They run in your browser. Nothing you type is sent anywhere."
            />
          </Reveal>

          <Reveal className="tools-feature">
            <div className="tools-feature__main">
              <span className="tools-feature__icon" aria-hidden="true">
                <Clock size={22} strokeWidth={1.5} />
              </span>
              <span className="tools-feature__label">Featured tool · 01</span>
              <h3 className="tools-feature__title">Screen-time calculator</h3>
              <p className="tools-feature__text">
                Add up your daily screen time. See what it becomes in a week, a
                month and a year. Then try a smaller number.
              </p>

              <Button to="/tools#screen-time" variant="ghost">
                Open the calculator
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
            </div>

            <div className="tools-feature__side">
              <p className="tools-feature__side-title">Also inside</p>
              <ul>
                {tools.slice(1).map((tool, i) => (
                  <li key={tool.name}>
                    <Link to="/tools" className="mini-tool">
                      <span className="mini-tool__index">
                        {String(i + 2).padStart(2, "0")}
                      </span>
                      <span className="mini-tool__body">
                        <span className="mini-tool__name">{tool.name}</span>
                        <span className="mini-tool__note">{tool.note}</span>
                      </span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight stats-section" id="numbers">
        <div className="container">
          <Reveal>
            <SectionTitle
              index="05"
              eyebrow="By the numbers"
              title={
                <>
                  Four verified facts about <em>online life.</em>
                </>
              }
              lede="Every figure links to its original source."
            />
          </Reveal>

          <div className="stats">
            {stats.map((stat, i) => (
              <Reveal key={stat.value} className="stat" delay={i * 60}>
                <p className="stat__value">{stat.value}</p>
                <p className="stat__label">{stat.label}</p>
                <a
                  className="stat__source"
                  href={stat.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {stat.source}
                  <ExternalLink size={11} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section how" id="how">
        <div className="container">
          <Reveal>
            <SectionTitle
              index="06"
              eyebrow="How MIRROR works"
              title={
                <>
                  Check. Learn. <em>Try.</em>
                </>
              }
              lede="Three ways in. Use them in any order."
            />
          </Reveal>

          <div className="steps">
            {steps.map((step, i) => (
              <Reveal key={step.title} className="step" delay={i * 80}>
                <span className="step__index">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="step__title">{step.title}</h3>
                <p className="step__text">{step.text}</p>
                <Link to={step.to} className="step__link">
                  {step.cta}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="container">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Start where you are
            </p>
            <h2 className="closing__title">
              Before you change the internet, <em>look at yourself.</em>
            </h2>
            <p className="closing__text">
              That is not a small thing. It is where every safer choice starts.
            </p>
            <div className="closing__actions">
              <Button to="/awareness">Read the guides</Button>
              <Button to="/tools" variant="ghost">
                Try a tool
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
