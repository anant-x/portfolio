"use client";

import type { CSSProperties, PointerEvent } from "react";
import { useState } from "react";
import Link from "next/link";

const signalNodes = [
  {
    id: "interface",
    label: "Interface",
    project: "Placement Prep AI",
    href: "/projects/placement-prep-ai",
    detail:
      "A guided setup-to-report experience for placement interview practice.",
  },
  {
    id: "intelligence",
    label: "Intelligence",
    project: "AI Video-Creation Platform",
    href: "/projects/ai-video-creation-platform",
    detail:
      "A scene-based workflow that keeps generated media editable and understandable.",
  },
  {
    id: "systems",
    label: "Systems",
    project: "Boundary Battle",
    href: "/projects/ball-by-ball-cricket-predictor",
    detail:
      "A live prediction system built around precise match and scoring state.",
  },
] as const;

export function WorkbenchSignal() {
  const [activeId, setActiveId] =
    useState<(typeof signalNodes)[number]["id"]>("interface");
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const activeNode =
    signalNodes.find((node) => node.id === activeId) ?? signalNodes[0];

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    setOffset({
      x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 12,
      y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 12,
    });
  }

  const style = {
    "--signal-x": `${offset.x}px`,
    "--signal-y": `${offset.y}px`,
  } as CSSProperties;

  return (
    <div
      className="workbench-signal"
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
    >
      <div
        className="signal-canvas"
        aria-label="Workbench Signal: three connected areas of Anant's work"
      >
        <span className="signal-line signal-line-a" aria-hidden="true" />
        <span className="signal-line signal-line-b" aria-hidden="true" />
        <span className="signal-line signal-line-c" aria-hidden="true" />
        <span className="signal-core" aria-hidden="true">
          AA
        </span>
        {signalNodes.map((node, index) => (
          <button
            key={node.id}
            type="button"
            className="signal-node"
            data-active={activeId === node.id}
            data-position={index + 1}
            onClick={() => setActiveId(node.id)}
            onFocus={() => setActiveId(node.id)}
            aria-pressed={activeId === node.id}
            aria-controls="signal-project"
          >
            <span>{node.label}</span>
          </button>
        ))}
      </div>

      <div id="signal-project" className="signal-readout" aria-live="polite">
        <div>
          <p>{activeNode.label} signal</p>
          <strong>{activeNode.project}</strong>
        </div>
        <p>{activeNode.detail}</p>
        <Link href={activeNode.href}>
          Open project <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}
