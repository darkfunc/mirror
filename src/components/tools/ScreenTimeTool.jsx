import { useState } from "react";

const fields = [
  { key: "phone", label: "Phone" },
  { key: "computer", label: "Laptop or computer" },
  { key: "tv", label: "TV or streaming" },
  { key: "games", label: "Games" },
];

function format(value) {
  return Number.isInteger(value) ? value : value.toFixed(1);
}

export default function ScreenTimeTool() {
  const [hours, setHours] = useState({
    phone: 2,
    computer: 1,
    tv: 1,
    games: 1,
  });

  const daily = fields.reduce(
    (total, field) => total + (Number(hours[field.key]) || 0),
    0,
  );
  const weekly = daily * 7;
  const monthly = daily * 30;
  const yearly = daily * 365;
  const fullDays = yearly / 24;
  const savedHours = 0.5 * 365;

  function updateHours(key, value) {
    setHours((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="tool-body">
      <div className="tool-fields">
        {fields.map((field) => (
          <label className="field" key={field.key}>
            <span className="label">{field.label}</span>
            <input
              className="input"
              type="number"
              min="0"
              max="24"
              step="0.5"
              inputMode="decimal"
              value={hours[field.key]}
              onChange={(event) => updateHours(field.key, event.target.value)}
            />
            <span className="hint">Hours per day</span>
          </label>
        ))}
      </div>

      <div className="tool-output" aria-live="polite">
        <div className="tool-output__main">
          <span>Each day</span>
          <strong>{format(daily)} hours</strong>
        </div>

        <div className="tool-output__grid">
          <div>
            <span>Each week</span>
            <strong>{format(weekly)} hours</strong>
          </div>
          <div>
            <span>Each month</span>
            <strong>{format(monthly)} hours</strong>
          </div>
          <div>
            <span>Each year</span>
            <strong>{format(yearly)} hours</strong>
          </div>
          <div>
            <span>That is</span>
            <strong>{format(fullDays)} full days</strong>
          </div>
        </div>
      </div>

      {daily > 24 && (
        <p className="form-message" role="alert">
          That is more than a full day. Check the numbers above.
        </p>
      )}

      <p className="hint">
        Cutting just 30 minutes a day saves {savedHours} hours a year — about{" "}
        {format(savedHours / 24)} full days.
      </p>
    </div>
  );
}
