"use client";

import { RotateCcw, Sparkles } from "lucide-react";
import { useState } from "react";

const target = ["interface", "intelligence", "system"];

export function SignalLab() {
  const [sequence, setSequence] = useState<string[]>([]);
  const complete = target.every((item, index) => sequence[index] === item);
  const failed = sequence.some((item, index) => target[index] !== item);

  function choose(item: string) {
    if (complete || failed) return;
    setSequence((current) => [...current, item]);
  }

  return (
    <div className="signal-lab-shell">
      <div className="signal-lab-grid" aria-hidden="true" />
      <p className="eyebrow">Hidden workbench / 001</p>
      <h1>Route the signal.</h1>
      <p>Connect the three layers in the order a useful product earns them.</p>
      <div className="signal-lab-controls">
        {["system", "interface", "intelligence"].map((item) => (
          <button
            type="button"
            key={item}
            onClick={() => choose(item)}
            disabled={sequence.includes(item) || complete || failed}
          >
            <span>{item.slice(0, 2).toUpperCase()}</span>
            {item}
          </button>
        ))}
      </div>
      <div className="signal-lab-result" aria-live="polite">
        {complete ? (
          <>
            <Sparkles />
            <strong>Signal locked.</strong>
            <span>Interface → intelligence → dependable system.</span>
          </>
        ) : failed ? (
          <>
            <strong>Signal dropped.</strong>
            <span>
              A product has to be understood before it can feel intelligent.
            </span>
          </>
        ) : (
          <>
            <strong>{sequence.length}/3 connected</strong>
            <span>Start with what the person can see and do.</span>
          </>
        )}
      </div>
      <button
        type="button"
        className="signal-lab-reset"
        onClick={() => setSequence([])}
      >
        <RotateCcw /> Reset signal
      </button>
    </div>
  );
}
