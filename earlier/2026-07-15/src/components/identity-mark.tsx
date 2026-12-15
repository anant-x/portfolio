"use client";

import type { CSSProperties, PointerEvent } from "react";
import { useState } from "react";

export function IdentityMark() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    setOffset({
      x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 9,
      y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 9,
    });
  }

  const style = {
    "--mark-x": `${offset.x}px`,
    "--mark-y": `${offset.y}px`,
  } as CSSProperties;

  return (
    <div
      className="identity-construction"
      role="img"
      aria-label="AA monogram constructed on a coordinate grid"
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
    >
      <span className="identity-axis identity-axis-x" aria-hidden="true" />
      <span className="identity-axis identity-axis-y" aria-hidden="true" />
      <span
        className="identity-coordinate identity-coordinate-a"
        aria-hidden="true"
      >
        01
      </span>
      <span
        className="identity-coordinate identity-coordinate-b"
        aria-hidden="true"
      >
        02
      </span>
      <strong>AA</strong>
      <small>Anant Arora · India → Hong Kong</small>
    </div>
  );
}
