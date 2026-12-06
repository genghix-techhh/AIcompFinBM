import type { Metadata } from "next";
import { NewsroomClient } from "@/components/NewsroomClient";

export const metadata: Metadata = {
  title: "Newsroom & Research — Market Notes & Quantitative Briefings",
  description:
    "Institutional research reports, GPU forward curve modeling papers, IOSCO governance updates, and daily compute market notes from AIcompFinBM.",
};

export default function NewsroomPage() {
  return (
    <div className="bg-[#06080D] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <span className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-sky-400">
            AIcompFinBM Research Desk
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Newsroom & Institutional Research
          </h1>
          <p className="mt-3 text-base text-slate-400">
            Quantitative analysis on GPU forward curves, LLM token clearing
            dynamics, hardware telemetry, and IOSCO benchmark governance.
          </p>
        </div>

        <NewsroomClient />
      </div>
    </div>
  );
}
