import ProgressBar from "../ProgressBar.jsx";
import useStoredState from "../../hooks/useStoredState.js";

const items = [
  { id: "passphrase", label: "I use a long, different passphrase for my main email." },
  { id: "two-step", label: "Two-step login is on for my important accounts." },
  { id: "permissions", label: "I have checked which apps can use my location." },
  { id: "private", label: "I know who can see my main profile." },
  { id: "alerts", label: "I have turned on login alerts where I can." },
  { id: "updates", label: "My phone and apps are set to update automatically." },
  { id: "old-apps", label: "I have removed apps I no longer use." },
  { id: "public-info", label: "I avoid posting my address, school or live location." },
];

export default function PrivacyChecklist() {
  const [checked, setChecked] = useStoredState("mirror.privacy.v1", {});
  const count = items.filter((item) => checked[item.id]).length;

  function toggle(id) {
    setChecked((current) => ({ ...current, [id]: !current[id] }));
  }

  function reset() {
    setChecked({});
  }

  return (
    <div className="tool-body">
      <ProgressBar
        value={count}
        max={items.length}
        label={`${count} of ${items.length} checked`}
        tone="sage"
      />

      <ul className="check-list check-list--boxes">
        {items.map((item) => (
          <li key={item.id}>
            <label className="checkbox">
              <input
                type="checkbox"
                checked={Boolean(checked[item.id])}
                onChange={() => toggle(item.id)}
              />
              <span>{item.label}</span>
            </label>
          </li>
        ))}
      </ul>

      <div className="tool-actions">
        <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
          Reset checklist
        </button>
      </div>

      <p className="hint">
        Your ticks are saved in this browser only. Do one item now, not all of
        them.
      </p>
    </div>
  );
}
