"use client";

import React, { useState } from "react";
import type { ForwardCurvePoint } from "@/data/marketData";

interface ForwardCurveChartProps {
  points: ForwardCurvePoint[];
  horizonMonths?: 6 | 36;
  height?: number;
}

export function ForwardCurveChart({
  points,
  horizonMonths = 36,
  height = 250,
}: ForwardCurveChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const visiblePoints = points.filter((p) => p.month <= horizonMonths);
  if (visiblePoints.length === 0) return null;

  const width = 640;
  const padLeft = 48;
  const padRight = 18;
  const padTop = 20;
  const padBottom = 34;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const allValues = visiblePoints.flatMap((p) => [p.termRate, p.impliedForward]);
  const minVal = Math.min(...allValues);
  const maxVal = Math.max(...allValues);
  const range = Math.max(0.2, maxVal - minVal);
  const yMin = Math.max(0.2, minVal - range * 0.16);
  const yMax = maxVal + range * 0.16;

  const mapPoint = (p: ForwardCurvePoint, i: number) => {
    const x =
      padLeft +
      (visiblePoints.length === 1
        ? plotW / 2
        : (i / (visiblePoints.length - 1)) * plotW);
    const yTerm = padTop + ((yMax - p.termRate) / (yMax - yMin)) * plotH;
    const yImplied =
      padTop + ((yMax - p.impliedForward) / (yMax - yMin)) * plotH;
    return { x, yTerm, yImplied, ...p };
  };

  const mapped = visiblePoints.map(mapPoint);

  const termPath = mapped
    .map((m, i) => `${i === 0 ? "M" : "L"}${m.x.toFixed(1)},${m.yTerm.toFixed(1)}`)
    .join(" ");

  const impliedPath = mapped
    .map(
      (m, i) =>
        `${i === 0 ? "M" : "L"}${m.x.toFixed(1)},${m.yImplied.toFixed(1)}`
    )
    .join(" ");

  const yTicks = [0, 0.33, 0.66, 1].map((t) => ({
    val: yMax - t * (yMax - yMin),
    y: padTop + t * plotH,
  }));

  const xLabelIndices =
    horizonMonths === 6 ? [0, 2, 4, 6] : [0, 6, 12, 18, 24, 30, 36];

  const active = hoverIdx !== null ? mapped[hoverIdx] : mapped[Math.min(6, mapped.length - 1)];

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * width;
    const clamped = Math.max(padLeft, Math.min(padLeft + plotW, relX));
    const ratio = (clamped - padLeft) / plotW;
    const idx = Math.round(ratio * (mapped.length - 1));
    setHoverIdx(Math.max(0, Math.min(mapped.length - 1, idx)));
  };

  return (
    <div className="w-full select-none">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-slate-300">
            <span className="h-2 w-4 rounded-full bg-sky-400" />
            Term Structure ($/GPU-hr)
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-300">
            <span className="h-2 w-4 rounded-full bg-amber-500" />
            Implied Forward Curve
          </span>
        </div>
        <span className="font-mono-tabular text-[11px] text-slate-400">
          Tenor 0–{horizonMonths} Months
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full overflow-visible"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverIdx(null)}
        role="img"
        aria-label="GPU Term Structure and Implied Forward Curve"
      >
        {yTicks.map((tick, idx) => (
          <g key={idx}>
            <line
              x1={padLeft}
              y1={tick.y}
              x2={width - padRight}
              y2={tick.y}
              stroke="rgba(255,255,255,0.08)"
              strokeDasharray="3 4"
            />
            <text
              x={padLeft - 8}
              y={tick.y + 3}
              textAnchor="end"
              fill="#64748B"
              fontSize="10"
              fontFamily="var(--font-mono), monospace"
            >
              ${tick.val.toFixed(2)}
            </text>
          </g>
        ))}

        {/* Term Structure Line (Cyan) */}
        <path
          d={termPath}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Implied Forward Line (Amber) */}
        <path
          d={impliedPath}
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2.2"
          strokeDasharray="5 3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* X Axis Tenor Markers */}
        {xLabelIndices.map((mIdx) => {
          const item = mapped.find((p) => p.month === mIdx);
          if (!item) return null;
          return (
            <text
              key={mIdx}
              x={item.x}
              y={height - 8}
              textAnchor="middle"
              fill="#64748B"
              fontSize="10"
              fontFamily="var(--font-mono), monospace"
            >
              {mIdx === 0 ? "Spot" : `M${mIdx}`}
            </text>
          );
        })}

        {/* Active Tenor Inspection */}
        <line
          x1={active.x}
          y1={padTop}
          x2={active.x}
          y2={padTop + plotH}
          stroke="rgba(255,255,255,0.18)"
          strokeDasharray="2 3"
        />
        <circle
          cx={active.x}
          cy={active.yTerm}
          r="4.5"
          fill="#06080D"
          stroke="#38BDF8"
          strokeWidth="2.2"
        />
        <circle
          cx={active.x}
          cy={active.yImplied}
          r="4.5"
          fill="#06080D"
          stroke="#F59E0B"
          strokeWidth="2.2"
        />
      </svg>

      <div className="mt-2 grid grid-cols-3 gap-2 rounded-lg border border-white/[0.06] bg-[#06080D]/80 px-3 py-2 text-xs">
        <div>
          <span className="text-slate-400">Tenor: </span>
          <span className="font-mono-tabular font-semibold text-white">
            {active.month === 0 ? "Spot (M0)" : `Month ${active.month}`}
          </span>
        </div>
        <div>
          <span className="text-slate-400">Term: </span>
          <span className="font-mono-tabular font-semibold text-sky-400">
            ${active.termRate.toFixed(2)}/hr
          </span>
        </div>
        <div className="text-right">
          <span className="text-slate-400">Implied: </span>
          <span className="font-mono-tabular font-semibold text-amber-400">
            ${active.impliedForward.toFixed(2)}/hr
          </span>
        </div>
      </div>
    </div>
  );
}
