import { useState } from "react";

const scenarios = [
  {
    id: "bank",
    from: "Secure Bank Alert <support@bank-security-check.com>",
    subject: "Your account will be closed in 24 hours",
    body: "We noticed a problem. Click the link below and confirm your password to keep your account open.",
    phishing: true,
    why: "It uses fear and urgency, asks for your password, and the email address is not the bank's real domain.",
  },
  {
    id: "school",
    from: "Office <office@yourschool.edu>",
    subject: "Sports day moved to Friday",
    body: "Sports day will now take place on Friday. No action is needed. Please bring a water bottle.",
    phishing: false,
    why: "There is no link, no request for personal information, and it comes from a known school address.",
  },
  {
    id: "parcel",
    from: "Parcel Track <delivery@parcel-track.info>",
    subject: "Your parcel is waiting",
    body: "Dear customer, your parcel is held. Pay a small fee here to release it today.",
    phishing: true,
    why: "It uses a generic greeting, a small unexpected fee and a link. Check the delivery company's real website instead.",
  },
  {
    id: "friend",
    from: "Unknown number",
    subject: "Hey, it's Maya",
    body: "I lost my phone. This is my new number. Can you send me the code you just got?",
    phishing: true,
    why: "A new number asking for a code is a common trick. Call your friend on a number you already know.",
  },
  {
    id: "storage",
    from: "Cloud Storage <help@account-help-center.net>",
    subject: "Your storage is full",
    body: "Your account will be limited. Verify your payment details now to keep your files.",
    phishing: true,
    why: "It threatens loss, asks for payment details and uses a look-alike web address. Open the app yourself instead.",
  },
];

export default function PhishingQuiz() {
  const [answers, setAnswers] = useState({});

  const answeredCount = scenarios.filter(
    (scenario) => answers[scenario.id] !== undefined,
  ).length;

  const score = scenarios.filter(
    (scenario) => answers[scenario.id] === scenario.phishing,
  ).length;

  function choose(scenario, choice) {
    setAnswers((current) => ({ ...current, [scenario.id]: choice }));
  }

  function reset() {
    setAnswers({});
  }

  return (
    <div className="tool-body">
      <div className="quiz__status" aria-live="polite">
        <span>
          {answeredCount} of {scenarios.length} answered
        </span>
        <span>
          Score: {score}/{scenarios.length}
        </span>
      </div>

      <div className="quiz">
        {scenarios.map((scenario, index) => {
          const chosen = answers[scenario.id];
          const answered = chosen !== undefined;
          const correct = chosen === scenario.phishing;

          return (
            <article className="quiz__card" key={scenario.id}>
              <p className="quiz__number">
                Message {String(index + 1).padStart(2, "0")}
              </p>
              <p className="quiz__from">{scenario.from}</p>
              <h3 className="quiz__subject">{scenario.subject}</h3>
              <p className="quiz__body">{scenario.body}</p>

              <div className="quiz__choices">
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => choose(scenario, false)}
                  disabled={answered}
                  aria-pressed={chosen === false}
                >
                  Looks genuine
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => choose(scenario, true)}
                  disabled={answered}
                  aria-pressed={chosen === true}
                >
                  Looks like a scam
                </button>
              </div>

              {answered && (
                <div
                  className={`quiz__feedback ${
                    correct ? "is-correct" : "is-wrong"
                  }`}
                  aria-live="polite"
                >
                  <p className="quiz__result">
                    {correct ? "Correct." : "Not quite."}{" "}
                    {scenario.phishing
                      ? "This message is a scam."
                      : "This message looks genuine."}
                  </p>
                  <p>{scenario.why}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="tool-actions">
        <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
          Reset quiz
        </button>
      </div>
    </div>
  );
}
