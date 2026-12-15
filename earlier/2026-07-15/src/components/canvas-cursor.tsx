"use client";

import { useEffect, useRef } from "react";

export function CanvasCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!canvas || !context || !finePointer || reducedMotion) return;

    let x = -100;
    let y = -100;
    let radius = 11;
    let visible = false;
    let frame = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const draw = () => {
      frame = 0;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (!visible) return;
      const color = getComputedStyle(document.documentElement)
        .getPropertyValue("--primary")
        .trim();
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.strokeStyle = color;
      context.globalAlpha = 0.72;
      context.lineWidth = 1;
      context.stroke();
      context.beginPath();
      context.arc(x, y, 2, 0, Math.PI * 2);
      context.globalAlpha = 1;
      context.fillStyle = color;
      context.fill();
    };
    const requestDraw = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      visible = true;
      radius = (event.target as Element | null)?.closest(
        "a, button, [data-cursor]",
      )
        ? 18
        : 11;
      requestDraw();
    };
    const leave = () => {
      visible = false;
      requestDraw();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="canvas-cursor" aria-hidden="true" />
  );
}
