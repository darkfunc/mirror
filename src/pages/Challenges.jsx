import { Check, RotateCcw } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import Button from "../components/Button.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import useStoredState from "../hooks/useStoredState.js";

const challenges = [
  {
    id: "one-hour",
    number: "01",
    title: "One hour offline",
    time: "1 hour",
    text: "Choose one hour today when your phone stays in another room.",
    steps: [
      "Pick a time that works for you.",
      "Put your phone somewhere you cannot see it.",
      "Do something you enjoy away from the screen.",
    ],
  },
  {
    id: "check-first",
    number: "02",
    title: "Check before you share",
    time: "10 minutes",
    text: "Find one post you were about to share. Check it before you pass it on.",
    steps: [
      "Look for the original source.",
      "Check the date.",
      "Search the claim with the words “fact check”.",
      "Share it only if you are still sure.",
    ],
  },
  {
    id: "clean-account",
    number: "03",
    title: "Clean up one account",
    time: "15 minutes",
    text: "Pick one account and make it a little safer.",
    steps: [
      "Change the password to a long passphrase.",
      "Turn on two-step login.",
      "Check who can see your profile.",
    ],
  },
  {
    id: "kind-message",
    number: "04",
    title: "Send one kind message",
    time: "5 minutes",
    text: "Send a message that makes someone's day a little better.",
    steps: [
      "Think of someone who might need it.",
      "Say something true and kind.",
      "Do not ask for anything in return.",
    ],
  },
  {
    id: "quiet-night",
    number: "05",
    title: "A quieter night",
    time: "30 minutes",
    text: "Keep your phone out of reach for 30 minutes before bed.",
    steps: [
      "Choose a place for your phone outside the bedroom.",
      "Set an alarm for the morning.",
      "Read, stretch or rest instead.",
    ],
  },
];

export default function Challenges() {
  useDocumentTitle("Challenges — MIRROR");

  const [done, setDone] = useStoredState("mirror.challenges.v1", {});
  const count = challenges.filter((challenge) => done[challenge.id]).length;
  const complete = count === challenges.length;

  function toggle(id) {
    setDone((current) => ({ ...current, [id]: !current[id] }));
  }

  function reset() {
    setDone({});
  }

  return (
    <>
      <PageHead
        index="05"
        label="Challenges"
        title={
          <>
            Small practices, <em>repeated.</em>
          </>
        }
        lede="Five simple challenges that turn good intentions into habits. Do them in any order. There is no streak to keep."
        meta="5 challenges · self-paced · no pressure"
        image="/images/challenges-notebook.jpg"
        imageAlt="A close-up of handwritten notes on paper."
      />

      <section className="section section--tight">
        <div className="container">
          <div className="challenges__top">
            <ProgressBar
              value={count}
              max={challenges.length}
              label={`${count} of ${challenges.length} complete`}
              tone="sage"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={reset}
              disabled={count === 0}
            >
              <RotateCcw size={13} aria-hidden="true" />
              Reset
            </Button>
          </div>

          {complete && (
            <div className="callout challenges__complete" role="status">
              <p className="callout__title">
                <Check size={14} aria-hidden="true" />
                All five complete
              </p>
              <p>
                Well done. Pick the one that helped most and keep it going. You
                can reset the list whenever you want to start again.
              </p>
            </div>
          )}

          <div className="challenges">
            {challenges.map((challenge) => (
              <article
                className={`challenge ${done[challenge.id] ? "is-done" : ""}`}
                key={challenge.id}
              >
                <div className="challenge__top">
                  <span className="challenge__number">{challenge.number}</span>
                  <span className="tag">{challenge.time}</span>
                </div>

                <h2 className="challenge__title">{challenge.title}</h2>
                <p className="challenge__text">{challenge.text}</p>

                <ul className="challenge__steps">
                  {challenge.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>

                <label className="challenge__check">
                  <input
                    type="checkbox"
                    checked={Boolean(done[challenge.id])}
                    onChange={() => toggle(challenge.id)}
                  />
                  <span>{done[challenge.id] ? "Done" : "Mark as done"}</span>
                </label>
              </article>
            ))}
          </div>

          <p className="hint challenges__hint">
            Your ticks are saved in this browser only. If a challenge does not
            fit your life, change it.
          </p>
        </div>
      </section>
    </>
  );
}
