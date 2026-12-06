"use client";

import React, { useId, useState } from "react";
import type { IndexPoint } from "@/data/marketData";

interface IndexLineChartProps {
  points: IndexPoint[];
  unit?: string;
  height?: number;
  accentColor?: string;
}

export function IndexLineChart({
  points,
  unit = "$/hr",
  height = 240,
  accentColor = "#38BDF8",
}: IndexLineChartProps) {
  const gradientId = useId().replace(/:/g, "");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  if (!points || points.length === 0) return null;

  const width = 640;
  const padLeft = 48;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 32;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const values = points.map((p) => p.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const range = Math.max(0.05, maxVal - minVal);
  const yMin = minVal - range * 0.14;
  const yMax = maxVal + range * 0.14;

  const coords = points.map((p, i) => {
    const x =
      padLeft + (points.length === 1 ? plotW / 2 : (i / (points.length - 1)) * plotW);
    const y = padTop + ((yMax - p.value) / (yMax - yMin)) * plotH;
    return { x, y, ...p };
  });

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${(
    padTop + plotH
  ).toFixed(1)} L${coords[0].x.toFixed(1)},${(padTop + plotH).toFixed(1)} Z`;

  const yTicks = [0, 0.33, 0.66, 1].map((t) => {
    const val = yMax - t * (yMax - yMin);
    const y = padTop + t * plotH;
    return { val, y };
  });

  const activePoint =
    hoverIdx !== null ? coords[hoverIdx] : coords[coords.length - 1];

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * width;
    const clamped = Math.max(padLeft, Math.min(padLeft + plotW, relX));
    const ratio = (clamped - padLeft) / plotW;
    const idx = Math.round(ratio * (points.length - 1));
    setHoverIdx(Math.max(0, Math.min(points.length - 1, idx)));
  };

  return (
    <div className="relative w-full select-none">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full overflow-visible"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverIdx(null)}
        role="img"
        aria-label="Index historical price chart"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.28" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal dashed gridlines */}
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

        {/* Area & line */}
        <path d={areaPath} fill={`url(#${gradientId})`} />
        <path
          d={linePath}
          fill="none"
          stroke={accentColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* X-axis boundary labels */}
        <text
          x={padLeft}
          y={height - 8}
          fill="#64748B"
          fontSize="10"
          fontFamily="var(--font-mono), monospace"
        >
          {points[0].date}
        </text>
        <text
          x={padLeft + plotW / 2}
          y={height - 8}
          textAnchor="middle"
          fill="#64748B"
          fontSize="10"
          fontFamily="var(--font-mono), monospace"
        >
          {points[Math.floor(points.length / 2)].date}
        </text>
        <text
          x={width - padRight}
          y={height - 8}
          textAnchor="end"
          fill="#64748B"
          fontSize="10"
          fontFamily="var(--font-mono), monospace"
        >
          {points[points.length - 1].date}
        </text>

        {/* Active crosshair & point */}
        <line
          x1={activePoint.x}
          y1={padTop}
          x2={activePoint.x}
          y2={padTop + plotH}
          stroke="rgba(56, 189, 248, 0.35)"
          strokeDasharray="2 3"
        />
        <circle
          cx={activePoint.x}
          cy={activePoint.y}
          r="5"
          fill="#06080D"
          stroke={accentColor}
          strokeWidth="2.2"
        />
      </svg>

      {/* Live readout strip */}
      <div className="mt-2 flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#06080D]/80 px-3 py-1.5 text-xs">
        <span className="font-mono-tabular text-slate-400">
          {hoverIdx !== null ? "Selected Date:" : "Latest Settlement:"}{" "}
          <span className="text-slate-200">{activePoint.date}</span>
        </span>
        <span className="font-mono-tabular font-semibold text-sky-400">
          ${activePoint.value.toFixed(2)}{" "}
          <span className="font-normal text-slate-500">{unit}</span>
        </span>
      </div>
    </div>
  );
}
