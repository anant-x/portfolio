import type { Metadata } from "next";

import { SignalLab } from "@/components/signal-lab";

export const metadata: Metadata = {
  title: "Signal Lab",
  description: "A hidden interactive experiment in Anant Arora's portfolio.",
  robots: { index: false, follow: false },
};

export default function LabPage() {
  return (
    <main className="lab-page">
      <div className="site-container">
        <SignalLab />
      </div>
    </main>
  );
}
