import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { nowSignal } from "@/data/now";

export function NowSection() {
  return (
    <section className="current-signal">
      <div className="site-container current-signal-shell">
        <div className="current-signal-heading">
          <div>
            <p className="eyebrow">Current signal</p>
            <h2>What has my attention now.</h2>
          </div>
          <p>Manually updated · {nowSignal.lastUpdated}</p>
        </div>
        <ol className="current-signal-list">
          {nowSignal.entries.map((entry, index) => (
            <li key={entry.label}>
              <span>0{index + 1}</span>
              <p>{entry.label}</p>
              <div>
                <h3>{entry.value}</h3>
                <p>{entry.detail}</p>
              </div>
              {entry.href ? (
                <Link href={entry.href} aria-label={`View ${entry.value}`}>
                  View <ArrowUpRight />
                </Link>
              ) : null}
            </li>
          ))}
        </ol>
        <div className="current-signal-more">
          <Link href="/now">
            Open the full Now page <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
