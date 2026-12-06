import useStoredState from "../../hooks/useStoredState.js";

const activities = [
  "a walk outside",
  "reading",
  "cooking",
  "seeing a friend",
  "a hobby",
  "resting",
];

export default function DetoxPlanner() {
  const [activity, setActivity] = useStoredState(
    "mirror.detox.activity.v1",
    "a walk outside",
  );
  const [minutes, setMinutes] = useStoredState("mirror.detox.minutes.v1", "30");
  const [days, setDays] = useStoredState("mirror.detox.days.v1", "5");
  const [plan, setPlan] = useStoredState("mirror.detox.plan.v1", null);

  function makePlan(event) {
    event.preventDefault();
    setPlan({ activity, minutes, days });
  }

  function clearPlan() {
    setPlan(null);
  }

  return (
    <div className="tool-body">
      <form className="tool-form" onSubmit={makePlan}>
        <div className="tool-fields">
          <label className="field">
            <span className="label">What will you do?</span>
            <select
              className="select"
              value={activity}
              onChange={(event) => setActivity(event.target.value)}
            >
              {activities.map((item) => (
                <option value={item} key={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span className="label">How long?</span>
            <select
              className="select"
              value={minutes}
              onChange={(event) => setMinutes(event.target.value)}
            >
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
            </select>
          </label>

          <label className="field">
            <span className="label">How many days?</span>
            <select
              className="select"
              value={days}
              onChange={(event) => setDays(event.target.value)}
            >
              <option value="3">3 days</option>
              <option value="5">5 days</option>
              <option value="7">7 days</option>
            </select>
          </label>
        </div>

        <button type="submit" className="btn btn--primary btn--sm">
          Make my plan
        </button>
      </form>

      {plan && (
        <div className="plan" aria-live="polite">
          <p className="plan__label">Your plan</p>
          <p className="plan__text">
            This week, I will make time for {plan.activity} for {plan.minutes}{" "}
            minutes on {plan.days} days. I will keep my phone in another room.
          </p>
          <p className="hint">
            Put this where you will see it. A small plan you keep is better than
            a big plan you drop.
          </p>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={clearPlan}
          >
            Clear plan
          </button>
        </div>
      )}
    </div>
  );
}
