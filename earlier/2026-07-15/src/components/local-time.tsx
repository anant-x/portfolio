"use client";

import { useEffect, useState } from "react";

function formatIndiaTime() {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(formatIndiaTime());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span
      className="local-time"
      aria-label={
        time
          ? `Current local time in India: ${time}`
          : "Current local time in India"
      }
    >
      <span aria-hidden="true" /> India · {time ?? "local time"}
    </span>
  );
}
