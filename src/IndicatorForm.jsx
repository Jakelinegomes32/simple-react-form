import { useState } from "react";
import "./IndicatorForm.css";

export default function IndicatorForm() {
  const [form, setForm] = useState({
    username: "Employee Trust Index",
    id: "ETI_001",
    grade1: "0.5",
    grade2: "1.0",
    situation: "",
    targetgrade: "6.0",
    semester: "1°",
    frequency: "Annually",
    major: "Human Resources",
    themes: ["Leadership"],
    status: true,
  });

  const targetgrade = ["6.0", "7.0", "8.0"];
  const semester = ["1° semester", "2° semester"];
  const frequencies = ["Monthly","Annually", "weekly"];
  const areas = ["Software engineer", "Computer science", "Devops" ];
  const themes = ["Database", "Backend", "Frontend", "Project"];

  function handleChange(e) {
    const { name, value, type, checked, selectedOptions } = e.target;

    if (type === "checkbox") {
      setForm((f) => ({ ...f, [name]: checked }));
    } else if (type === "select-multiple") {
      const vals = Array.from(selectedOptions).map((o) => o.value);
      setForm((f) => ({ ...f, [name]: vals }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Submitting Indicator:", form);
    alert("Saved! (Check the console for the payload)");
  }

  return (
    <div className="indicator-page">
      <form className="indicator-card" onSubmit={handleSubmit}>
        <h1 className="indicator-title">Students Form</h1>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="username">User Name</label>
            <input
              id="username"
              name="username"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Indicator name"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="id">ID</label>
            <input
              id="id"
              name="id"
              type="text"
              value={form.id}
              onChange={handleChange}
              placeholder="e.g., ETI_001"
              required
            />
          </div>
        </div>

        <h2 className="section-title">Grades</h2>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="grade1">Grade 1</label>
            <input
              id="grade1"
              name="grade1"
              type="number"
              inputMode="decimal"
              step="0.5"
              value={form.grade1}
              onChange={handleChange}
              placeholder="0.5"
            />
          </div>

          <div className="form-field">
            <label htmlFor="grade2">Grade 2</label>
            <input
              id="grade2"
              name="grade2"
              type="number"
              inputMode="decimal"
              step="0.5"
              value={form.grade2}
              onChange={handleChange}
              placeholder="1.0"
            />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="situation">Situation</label>
          <textarea
            id="situation"
            name="situation"
            rows={3}
            value={form.situation}
            onChange={handleChange}
            placeholder="Text"
          />
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="targetgrade">Target Grade</label>
            <select
              id="targetgrade"
              name="targetgrade"
              value={form.targetgrade}
              onChange={handleChange}
            >
              {targetgrade.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="semester">Semester</label>
            <select
              id="semester"
              name="semester"
              value={form.semester}
              onChange={handleChange}
            >
              {semester.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="frequency">Frequency</label>
            <select
              id="frequency"
              name="frequency"
              value={form.frequency}
              onChange={handleChange}
            >
              {frequencies.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="major">Major</label>
            <select
              id="major"
              name="major"
              value={form.major}
              onChange={handleChange}
            >
              {areas.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="themes">Subjects</label>
            <select
              id="themes"
              name="themes"
              multiple
              value={form.themes}
              onChange={handleChange}
              aria-describedby="themesHelp"
            >
              {themes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <small id="themesHelp" className="help-text">
              Hold Ctrl/Cmd to select multiple.
            </small>
          </div>

          <div className="form-field switch-field">
            <label htmlFor="status">Status</label>
            <label className="switch">
              <input
                id="status"
                name="status"
                type="checkbox"
                checked={form.status}
                onChange={handleChange}
              />
              <span className="slider" />
            </label>
          </div>
        </div>

        <div className="actions">
          <button type="submit" className="primary">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
