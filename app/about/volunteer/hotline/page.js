"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, RotateCcw } from "lucide-react";
import {
  NODES,
  buildSummary,
  isEmpty,
  isVisible,
  nowTime,
  todayISO,
} from "components/hotlineTree/hotlineTree";
import classes from "./page.module.css";

/* =========================
   ONE FIELD
========================= */

function Field({ f, answers, setAnswer, hasError }) {
  if (f.type === "info") {
    return (
      <div className={`${classes.info} ${f.tone === "alert" ? classes.infoAlert : ""}`}>
        {f.render()}
      </div>
    );
  }

  const label = (
    <>
      {f.label}
      {f.required && " *"}
      {f.hint && <span className={classes.hint}>{f.hint}</span>}
    </>
  );
  const error = hasError && <p className={classes.error}>Please answer this to continue.</p>;

  if (f.type === "radio" || f.type === "checks") {
    const multi = f.type === "checks";
    const value = answers[f.id];
    return (
      <fieldset className={classes.field}>
        <legend className={classes.label}>{label}</legend>
        <div className={classes.options}>
          {f.options.map((opt) => {
            const on = multi ? (value || []).includes(opt) : value === opt;
            return (
              <label key={opt} className={`${classes.option} ${on ? classes.optionOn : ""}`}>
                <input
                  type={multi ? "checkbox" : "radio"}
                  name={f.id}
                  checked={on}
                  onChange={() => {
                    if (!multi) return setAnswer(f.id, opt);
                    const set = new Set(value || []);
                    on ? set.delete(opt) : set.add(opt);
                    setAnswer(f.id, f.options.filter((o) => set.has(o)));
                  }}
                />
                <span>{opt}</span>
              </label>
            );
          })}
        </div>
        {error}
      </fieldset>
    );
  }

  const id = `hotline-${f.id}`;
  const common = {
    id,
    className: classes.input,
    value: answers[f.id] || "",
    onChange: (e) => setAnswer(f.id, e.target.value),
  };

  return (
    <div className={classes.field}>
      <label htmlFor={id} className={classes.label}>
        {label}
      </label>
      {f.type === "textarea" ? (
        <textarea rows={3} {...common} />
      ) : (
        <input type={f.type === "date" ? "date" : "text"} {...common} />
      )}
      {error}
    </div>
  );
}

/* =========================
   PAGE
========================= */

export default function HotlineGuidePage() {
  const [answers, setAnswers] = useState({});
  const [history, setHistory] = useState(["start"]);
  const [errors, setErrors] = useState([]);
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const [armed, setArmed] = useState(false);
  const [dirty, setDirty] = useState(false);
  const summaryRef = useRef(null);

  // Set date/time on the client only (avoids hydration mismatch)
  useEffect(() => {
    setAnswers((a) => ({ callDate: todayISO(), callStart: nowTime(), ...a }));
  }, []);

  // Warn before closing the tab with unsaved notes
  useEffect(() => {
    if (!dirty) return;
    const handler = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  const currentId = history[history.length - 1];
  const node = NODES[currentId];
  const isSummary = currentId === "summary";
  const preview = useMemo(() => buildSummary(answers, history), [answers, history]);

  function setAnswer(id, value) {
    setAnswers((a) => ({ ...a, [id]: value }));
    setDirty(true);
    setErrors((e) => e.filter((x) => x !== id));
  }

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goNext() {
    const missing = node.fields.filter(
      (f) => f.required && isVisible(f, answers) && isEmpty(answers[f.id])
    );
    if (missing.length) {
      setErrors(missing.map((f) => f.id));
      return;
    }
    setErrors([]);
    const next = typeof node.next === "function" ? node.next(answers) : node.next;
    const newHistory = [...history, next];

    if (next === "summary") {
      const updated = { ...answers, callEnd: answers.callEnd || nowTime() };
      setAnswers(updated);
      setDraft(buildSummary(updated, newHistory));
    }
    setHistory(newHistory);
    scrollTop();
  }

  function goBack() {
    if (history.length > 1) {
      setHistory(history.slice(0, -1));
      setErrors([]);
    }
  }

  function jumpTo(index) {
    setHistory(history.slice(0, index + 1));
    setErrors([]);
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(draft);
    } catch {
      summaryRef.current?.select();
      document.execCommand("copy");
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  function newCall() {
    if (!armed) {
      setArmed(true);
      setTimeout(() => setArmed(false), 4000);
      return;
    }
    setAnswers({ callDate: todayISO(), callStart: nowTime() });
    setHistory(["start"]);
    setErrors([]);
    setDraft("");
    setDirty(false);
    setArmed(false);
    scrollTop();
  }

  return (
    <div className={classes.page}>
      <header className={classes.header}>
        <div>
          <h1 className={classes.title}>Hotline Call Guide</h1>
          <p className={classes.subtitle}>Hands United · Deaf immigration hotline</p>
        </div>
        <p className={classes.notice}>
          Nothing on this page is saved or sent anywhere. Copy the summary into the
          call notes before you close or refresh. Advocates give information and
          referrals, not legal advice.
        </p>
      </header>

      <nav className={classes.crumbs} aria-label="Steps in this call">
        {history.map((id, i) => {
          const current = i === history.length - 1;
          return (
            <button
              key={`${id}-${i}`}
              type="button"
              className={`${classes.crumb} ${current ? classes.crumbCurrent : ""}`}
              onClick={current ? undefined : () => jumpTo(i)}
              aria-current={current ? "step" : undefined}
            >
              {NODES[id].section}
            </button>
          );
        })}
      </nav>

      <div className={`${classes.layout} ${isSummary ? classes.layoutFull : ""}`}>
        <section
          className={`${classes.card} ${node.tone === "alert" ? classes.cardAlert : ""}`}
          aria-live="polite"
        >
          <div className={classes.sectionTag}>{node.section}</div>
          <h2 className={classes.cardTitle}>{node.title}</h2>

          {isSummary ? (
            <>
              <p className={classes.help}>
                Review and edit if needed, then copy it into the call's notes section.
                Edits made here are lost if you go back to change answers.
              </p>
              <textarea
                ref={summaryRef}
                className={`${classes.input} ${classes.summaryText}`}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                aria-label="Call summary"
              />
              <div className={classes.actions}>
                <button type="button" className={classes.primaryButton} onClick={copySummary}>
                  {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                  {copied ? "Copied" : "Copy summary"}
                </button>
                <button type="button" className={classes.secondaryButton} onClick={goBack}>
                  <ArrowLeft aria-hidden="true" /> Back to edit answers
                </button>
                <button
                  type="button"
                  className={`${classes.dangerButton} ${armed ? classes.dangerArmed : ""}`}
                  onClick={newCall}
                >
                  <RotateCcw aria-hidden="true" />
                  {armed ? "Click again to clear everything" : "Start new call"}
                </button>
              </div>
            </>
          ) : (
            <>
              {node.help && <p className={classes.help}>{node.help}</p>}

              {node.fields
                .filter((f) => isVisible(f, answers))
                .map((f) => (
                  <Field
                    key={f.id}
                    f={f}
                    answers={answers}
                    setAnswer={setAnswer}
                    hasError={errors.includes(f.id)}
                  />
                ))}

              <div className={classes.nav}>
                <button
                  type="button"
                  className={classes.secondaryButton}
                  onClick={goBack}
                  disabled={history.length <= 1}
                >
                  <ArrowLeft aria-hidden="true" /> Back
                </button>
                <button type="button" className={classes.primaryButton} onClick={goNext}>
                  {currentId === "wrap" ? "Make summary" : "Next"}
                  <ArrowRight aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </section>

        {!isSummary && (
          <aside className={classes.preview} aria-label="Notes preview">
            <div className={classes.previewCard}>
              <h3>Notes so far</h3>
              <pre>{preview}</pre>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}