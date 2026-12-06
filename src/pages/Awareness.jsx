import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

const guides = [
  {
    id: "footprints",
    number: "01",
    title: "Your digital footprint",
    image: "/images/footprints.jpg",
    alt: "A hand holding a phone with social media apps on the screen.",
    intro:
      "Every post, like and comment leaves a mark. Some marks are easy to remove. Others are not.",
    know: [
      "A screenshot can copy a post before you delete it.",
      "Old accounts can still show your name or photos.",
      "People you do not know can sometimes see public posts.",
      "A post can be shared outside the app.",
    ],
    do: [
      "Ask: would I be okay if a parent, teacher or future boss saw this?",
      "Check who can see your profile.",
      "Search your name in a private window.",
      "Remove old accounts you no longer use.",
    ],
    try: "Search your name in a private window. Write down one thing you would change.",
  },
  {
    id: "cyberbullying",
    number: "02",
    title: "Cyberbullying",
    image: "/images/cyberbullying.jpg",
    alt: "A young person looking at a phone in a dark room.",
    intro:
      "Cyberbullying is when someone uses messages, posts or images to hurt, scare or embarrass another person. It can happen again and again.",
    know: [
      "It can happen at any time, even when you are at home.",
      "People may say things online they would not say face to face.",
      "It is not your fault.",
      "Keeping evidence can help you get support.",
    ],
    do: [
      "Do not reply when you are angry.",
      "Save screenshots of what happened.",
      "Block and report the person.",
      "Tell a trusted adult.",
      "If someone is in danger, call 119 (police) or 1990 (ambulance).",
      "If a child is being hurt, call Childline on 1929.",
    ],
    try: "Find the block and report buttons on one app you use.",
  },
  {
    id: "misinformation",
    number: "03",
    title: "Fake news",
    image: "/images/misinformation.jpg",
    alt: "A stack of newspapers on a table.",
    intro:
      "Fake news is false or misleading information. It spreads because it makes us feel strong emotions, like fear or anger.",
    know: [
      "A headline can be true, false or only partly true.",
      "Photos and videos can be old or edited.",
      "Many accounts share the same story without checking it.",
      "A quick check is better than a quick share.",
    ],
    do: [
      "Read past the headline.",
      "Look for the original source.",
      "Check the date.",
      "Search the claim with the words “fact check”.",
      "Ask: who benefits if I share this?",
    ],
    try: "Pick one post from your feed. Find the original source before you share it.",
  },
  {
    id: "privacy",
    number: "04",
    title: "Privacy and safety",
    image: "/images/privacy.jpg",
    alt: "A computer screen showing the word Security.",
    intro:
      "Privacy is about control. It means deciding who can see your information and how it is used.",
    know: [
      "Apps can ask for access to your location, camera, contacts or microphone.",
      "Public profiles can be seen by people you do not know.",
      "Reusing passwords means one leak can open many accounts.",
      "Two-step login adds a second check.",
    ],
    do: [
      "Use a long, different password for important accounts.",
      "Turn on two-step login.",
      "Check app permissions.",
      "Limit location sharing.",
      "Keep your device updated.",
    ],
    try: "Open the privacy settings on one app and turn off one permission you do not need.",
  },
  {
    id: "wellbeing",
    number: "05",
    title: "Screen time and wellbeing",
    image: "/images/wellbeing.jpg",
    alt: "A calm lake and mountains at sunset.",
    intro:
      "Screens are not bad. But they can take more time and attention than we plan.",
    know: [
      "Apps are designed to keep you scrolling.",
      "Late screen time can make sleep harder.",
      "Comparing yourself to edited photos can make you feel worse.",
      "Small breaks can help.",
    ],
    do: [
      "Set a daily limit for one app.",
      "Keep your phone out of the bedroom.",
      "Take a 10-minute break every hour.",
      "Do something offline you enjoy.",
      "Talk to someone if you feel low. Call a trusted adult or a local helpline.",
    ],
    try: "Choose one hour today when your phone stays in another room.",
  },
];

export default function Awareness() {
  useDocumentTitle("Learn — MIRROR");

  return (
    <>
      <PageHead
        index="03"
        label="Learn"
        title={
          <>
            Understand the internet you <em>actually use.</em>
          </>
        }
        lede="Five short guides about the things that affect us online. Each one explains what happens and gives you something simple to try."
        meta="5 guides · plain English · no sign-up"
      />

      <section className="section section--tight">
        <div className="container">
          <nav className="guide-nav" aria-label="Guide topics">
            <p className="guide-nav__title">On this page</p>
            <ul>
              {guides.map((guide) => (
                <li key={guide.id}>
                  <a href={`#${guide.id}`}>
                    <span>{guide.number}</span>
                    {guide.title}
                    <ArrowDown size={13} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="guides">
            {guides.map((guide) => (
              <article className="guide" id={guide.id} key={guide.id}>
                <figure className="guide__media">
                  <img
                    src={guide.image}
                    alt={guide.alt}
                    loading="lazy"
                    width="900"
                    height="600"
                  />
                </figure>

                <div className="guide__body">
                  <p className="guide__label">
                    {guide.number} · Guide
                  </p>
                  <h2 className="guide__title">{guide.title}</h2>
                  <p className="guide__intro">{guide.intro}</p>

                  <div className="guide__columns">
                    <div>
                      <h3>What to know</h3>
                      <ul className="guide__list">
                        {guide.know.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3>What to do</h3>
                      <ul className="guide__list guide__list--check">
                        {guide.do.map((item) => (
                          <li key={item}>
                            <Check size={13} aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="callout guide__try">
                    <p className="callout__title">Try this</p>
                    <p>{guide.try}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="section-foot section-foot--split">
            <p className="hint">
              Want to learn more? Read the guides or try one of the tools.
            </p>
            <Link className="text-link" to="/tools">
              Open the tools
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
