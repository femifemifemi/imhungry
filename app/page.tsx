"use client";

// Milestone 1: her screen, UI only. "Sending" logs the payload and switches
// to the sent view locally. Milestone 2 replaces the console.log with a POST.
import { useState } from "react";
import { CUISINES } from "@/lib/cuisines";
import { buildRequest, canSend, nextChipState } from "@/lib/request";
import { MOODS, type ChipState, type Mood, type NewHungerRequest } from "@/lib/types";

const MOOD_LABELS: Record<Mood, string> = {
  light: "🥗 Light",
  medium: "🍛 Medium",
  heavy: "🍖 Heavy",
  sweet: "🍩 Sweet treat",
};

const CHIP_ICON: Record<ChipState, string> = { neutral: "", craving: "😋 ", nope: "🙅‍♀️ " };

export default function HerScreen() {
  const [mood, setMood] = useState<Mood | null>(null);
  const [chips, setChips] = useState<Record<string, ChipState>>({});
  const [surpriseMe, setSurpriseMe] = useState(false);
  const [sent, setSent] = useState<NewHungerRequest | null>(null);

  const sendable = canSend(mood, surpriseMe);

  function toggleChip(cuisine: string) {
    setChips((prev) => ({ ...prev, [cuisine]: nextChipState(prev[cuisine] ?? "neutral") }));
  }

  function send() {
    if (!sendable) return;
    const request = buildRequest(mood, chips, surpriseMe);
    console.log("POST /api/requests (Milestone 2)", request);
    setSent(request);
  }

  function cancel() {
    setSent(null);
    setMood(null);
    setChips({});
    setSurpriseMe(false);
  }

  if (sent) {
    return (
      <main className="screen">
        <h1>Sent! 💌</h1>
        <p className="status">Waiting on him…</p>
        <ul className="summary">
          {sent.mood && <li>Mood: {MOOD_LABELS[sent.mood]}</li>}
          {sent.surpriseMe && <li>🎁 Surprise me</li>}
          {sent.cravings.length > 0 && <li>Craving: {sent.cravings.join(", ")}</li>}
          {sent.nopes.length > 0 && <li>Not feeling: {sent.nopes.join(", ")}</li>}
        </ul>
        <button className="secondary" onClick={cancel}>
          Cancel request
        </button>
      </main>
    );
  }

  return (
    <main className="screen">
      <h1>Hungry? 🍽️</h1>

      <section>
        <h2>
          Mood <span className="hint">{surpriseMe ? "(required for a surprise)" : "(optional)"}</span>
        </h2>
        <div className="moods">
          {MOODS.map((m) => (
            <button
              key={m}
              className={mood === m ? "mood selected" : "mood"}
              aria-pressed={mood === m}
              onClick={() => setMood(mood === m ? null : m)}
            >
              {MOOD_LABELS[m]}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2>
          Cuisines <span className="hint">tap: craving, again: nope, again: clear</span>
        </h2>
        <div className="chips">
          {CUISINES.map((c) => {
            const state = chips[c] ?? "neutral";
            return (
              <button key={c} className={`chip ${state}`} onClick={() => toggleChip(c)}>
                {CHIP_ICON[state]}
                {c}
              </button>
            );
          })}
        </div>
      </section>

      <label className="surprise">
        <input type="checkbox" checked={surpriseMe} onChange={(e) => setSurpriseMe(e.target.checked)} />
        🎁 Surprise me
      </label>

      <button className="primary" disabled={!sendable} onClick={send}>
        I&apos;m hungry
      </button>
      {!sendable && <p className="hint center">Pick a mood so he knows what to surprise you with.</p>}
    </main>
  );
}
