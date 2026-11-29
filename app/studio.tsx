"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeftRight,
  BookOpen,
  Check,
  ChevronDown,
  Clock3,
  Copy,
  FileText,
  Globe2,
  Languages,
  Layers,
  LoaderCircle,
  MessagesSquare,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from "lucide-react";
import { languages, samples, textLimit, tones } from "@/lib/catalog.mjs";

import { lookupExample, exampleHelp } from "@/lib/examples.mjs";

type Lang = keyof typeof languages;
type Mode = "examples" | "openai" | "libretranslate";
type Entry = {
  id: string;
  time: number;
  text: string;
  translation: string;
  from: Lang;
  to: Lang;
  tone: string;
  mode: Mode;
};
const historyKey = "ai-translate-studio:history:v1";
const sampleIcons = [FileText, BookOpen, MessagesSquare];

function readHistory(): Entry[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(historyKey) || "[]");
    if (!Array.isArray(data)) return [];
    return data
      .filter(
        (v): v is Entry =>
          !!v &&
          typeof v.id === "string" &&
          typeof v.text === "string" &&
          typeof v.translation === "string" &&
          Number.isFinite(v.time) &&
          Object.hasOwn(languages, v.from) &&
          Object.hasOwn(languages, v.to) &&
          tones.includes(v.tone) &&
      ["openai", "examples", "libretranslate"].includes(v.mode),
      )
      .slice(0, 20);
  } catch {
    return [];
  }
}

function LanguageSelect({
  label,
  value,
  other,
  disabled,
  onChange,
}: {
  label: string;
  value: Lang;
  other: Lang;
  disabled: boolean;
  onChange: (value: Lang) => void;
}) {
  return (
    <label className="language">
      <span>{label}</span>
      <span className="select-wrap">
        <select
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value as Lang)}
        >
          {Object.entries(languages).map(([code, name]) => (
            <option key={code} value={code} disabled={code === other}>
              {name}
            </option>
          ))}
        </select>
        <ChevronDown size={15} aria-hidden="true" />
      </span>
    </label>
  );
}

export default function Studio({ mode }: { mode: Mode }) {
  const [tab, setTab] = useState<"desk" | "history">("desk");
  const [from, setFrom] = useState<Lang>("en");
  const [to, setTo] = useState<Lang>("es");
  const [tone, setTone] = useState("Neutral");
  const [text, setText] = useState(samples[0].lines.en[0]);
  const [result, setResult] = useState<Entry | null>(null);
  const [history, setHistory] = useState<Entry[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [storageNotice, setStorageNotice] = useState("");
  const submitting = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const sync = () => setHistory(readHistory());
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  function invalidate() {
    setResult(null);
    setError("");
    setCopied(false);
  }
  function saveHistory(next: Entry[]) {
    setHistory(next);
    try {
      localStorage.setItem(historyKey, JSON.stringify(next));
      setStorageNotice("");
    } catch {
      setStorageNotice(
        "Browser storage is unavailable. This history will last for this session.",
      );
    }
  }
  function swap() {
    const example = samples.find((item) => item.lines[from].includes(text));
    setFrom(to);
    setTo(from);
    setText(result?.translation ?? (example ? example.lines[to][0] : text));
    invalidate();
  }
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (submitting.current || !text.trim()) return;
    submitting.current = true;
    setBusy(true);
    invalidate();
    try {
      let translation: string;
      if (mode === "examples") {
        const example = lookupExample(text, from, to, tone);
        if (!example) throw new Error(exampleHelp);
        translation = example;
      } else {
        const response = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, from, to, tone }),
        });
        const data = await response.json();
        if (!response.ok)
          throw new Error(data.error || "Translation failed. Try again.");
        translation = data.translation;
      }
      const entry: Entry = {
        id: crypto.randomUUID(),
        time: Date.now(),
        text,
        from,
        to,
        tone,
        translation,
        mode,
      };
      setResult(entry);
      const existing = storageNotice ? history : readHistory();
      saveHistory([entry, ...existing].slice(0, 20));
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Could not reach the studio. Try again.",
      );
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }
  function restore(entry: Entry) {
    setText(entry.text);
    setFrom(entry.from);
    setTo(entry.to);
    setTone(entry.tone);
    setResult(entry);
    setError("");
    setCopied(false);
    setTab("desk");
    setConfirmClear(false);
  }
  async function copyResult() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.translation);
      setCopied(true);
    } catch {
      setError(
        "Copy is unavailable in this browser. Select the translation to copy it manually.",
      );
    }
  }

  return (
    <>
      <header className="topbar">
        <div className="nav-inner">
          <div className="brand">
            <span className="brand-icon">
              <Languages size={23} />
            </span>
            <span>AI Translate Studio</span>
          </div>
          <nav aria-label="Studio views">
            <button
              aria-current={tab === "desk" ? "page" : undefined}
              onClick={() => setTab("desk")}
            >
              <Layers size={16} /> Workspace
            </button>
            <button
              disabled={busy}
              aria-current={tab === "history" ? "page" : undefined}
              onClick={() => {
                setTab("history");
                setConfirmClear(false);
              }}
            >
              <Clock3 size={16} /> History
              {history.length > 0 && (
                <span className="number">{history.length}</span>
              )}
            </button>
          </nav>
        </div>
      </header>
      <main className="shell">
        <div className="heading">
          <div>
            <h1>
              {tab === "desk" ? "Translation desk" : "Translation history"}
              <em>.</em>
            </h1>
            <p>
              {tab === "desk"
                ? "A workspace for multilingual product copy and technical notes."
                : "Your last 20 translations, saved in this browser."}
            </p>
          </div>
          <span className="mode">
            <span className="mode-dot" />
            {mode === "examples"
              ? "Example mode"
              : mode === "libretranslate"
                ? "LibreTranslate mode"
                : "OpenAI mode"}
          </span>
        </div>
        {storageNotice && (
          <p className="notice" role="status">
            {storageNotice}
          </p>
        )}
        {tab === "desk" ? (
          <>
            <form ref={formRef} className="desk" onSubmit={submit}>
              <div className="panes">
                <div className="pane">
                  <div className="pane-head">
                    <LanguageSelect
                      label="Source language"
                      value={from}
                      other={to}
                      disabled={busy}
                      onChange={(v) => {
                        setFrom(v);
                        invalidate();
                      }}
                    />
                  </div>
                  <textarea
                    aria-label="Source text"
                    spellCheck={false}
                    maxLength={textLimit}
                    value={text}
                    disabled={busy}
                    placeholder="Type or paste a passage…"
                    onChange={(e) => {
                      setText(e.target.value);
                      invalidate();
                    }}
                    onKeyDown={(e) => {
                      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                        e.preventDefault();
                        formRef.current?.requestSubmit();
                      }
                    }}
                  />
                  <div className="pane-foot">
                    <span>{text.length.toLocaleString("en-US")} / 4,000</span>
                    <button
                      type="button"
                      disabled={!text || busy}
                      className="quiet"
                      onClick={() => {
                        setText("");
                        invalidate();
                      }}
                    >
                      Clear
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={busy}
                  className="swap"
                  aria-label="Swap languages"
                  onClick={swap}
                >
                  <ArrowLeftRight size={18} />
                </button>
                <div className="pane output-pane">
                  <div className="pane-head">
                    <LanguageSelect
                      label="Target language"
                      value={to}
                      other={from}
                      disabled={busy}
                      onChange={(v) => {
                        setTo(v);
                        invalidate();
                      }}
                    />
                  </div>
                  <div
                    className={"result" + (!result ? " placeholder" : "")}
                    aria-label="Translated text"
                    aria-live="polite"
                    aria-busy={busy}
                    lang={result ? to : "en"}
                  >
                    {busy
                      ? "Translating…"
                      : (result?.translation ??
                        "Your translation will appear here.")}
                  </div>
                  <div className="pane-foot">
                    <span>
                      {result
                        ? result.mode === "examples"
                          ? "Built-in example"
                          : result.mode === "libretranslate"
                            ? "Generated by LibreTranslate"
                            : "Generated by OpenAI"
                        : "Translation output"}
                    </span>
                    <button
                      type="button"
                      className="quiet"
                      disabled={!result}
                      onClick={copyResult}
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}{" "}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>
              <div className="toolbar">
                <fieldset className="tone" disabled={busy}>
                  <legend>
                    <SlidersHorizontal size={15} /> Tone
                  </legend>
                  <div className="segments">
                    {tones.map((t) => (
                      <button
                        type="button"
                        key={t}
                        aria-pressed={tone === t}
                        onClick={() => {
                          if (t !== tone) {
                            setTone(t);
                            invalidate();
                          }
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <button className="primary" disabled={busy || !text.trim()}>
                  {busy ? (
                    <LoaderCircle className="spin" size={16} />
                  ) : (
                    <Sparkles size={16} />
                  )}{" "}
                  {busy ? "Translating…" : "Translate"}
                </button>
              </div>
            </form>
            {error && (
              <p className="notice error" role="alert">
                {error}
              </p>
            )}
            <section className="examples">
              <h2>Try an example</h2>
              <p>
                {mode === "examples"
                  ? "These passages work without an API key. Try a different language or tone."
                  : "Load a passage or enter your own text above."}
              </p>
              <div className="sample-grid">
                {samples.map((s, i) => {
                  const Icon = sampleIcons[i];
                  return (
                    <button
                      disabled={busy}
                      key={s.id}
                      onClick={() => {
                        setText(s.lines[from][0]);
                        invalidate();
                      }}
                    >
                      <span className={"sample-icon color-" + i}>
                        <Icon size={20} />
                      </span>
                      <span>
                        <strong>{s.label}</strong>
                        <small>{s.category}</small>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        ) : (
          <section className="history">
            {history.length > 0 ? (
              <>
                <div className="history-menu">
                  {confirmClear ? (
                    <>
                      <span>Clear all saved translations?</span>
                      <button
                        className="minor"
                        onClick={() => {
                          saveHistory([]);
                          setConfirmClear(false);
                        }}
                      >
                        Clear all
                      </button>
                      <button
                        className="quiet"
                        onClick={() => setConfirmClear(false)}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      className="quiet"
                      onClick={() => setConfirmClear(true)}
                    >
                      <Trash2 size={15} /> Clear history
                    </button>
                  )}
                </div>
                {history.map((entry) => (
                  <button
                    key={entry.id}
                    className="history-row"
                    onClick={() => restore(entry)}
                  >
                    <div>
                      <strong>
                        {languages[entry.from]} to {languages[entry.to]}
                      </strong>
                      <span>
                        {entry.tone} ·{" "}
                        {new Date(entry.time).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <p>{entry.text}</p>
                    <p lang={entry.to}>{entry.translation}</p>
                  </button>
                ))}
              </>
            ) : (
              <div className="empty">
                <Clock3 size={30} />
                <h2>No translations yet</h2>
                <p>Translate a passage to start your history.</p>
                <button className="minor" onClick={() => setTab("desk")}>
                  Open workspace
                </button>
              </div>
            )}
          </section>
        )}
      </main>
      <footer className="shell footnote">
        <Globe2 size={15} /> AI Translate Studio
      </footer>
    </>
  );
}
