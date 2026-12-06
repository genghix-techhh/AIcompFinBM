import React from "react";

export function OrbitalGlobeSvg() {
  const dots: Array<{ cx: number; cy: number; r: number; opacity: number }> = [];
  // Deterministic wireframe dot lattice clipped to sphere
  const radius = 128;
  const centerX = 180;
  const centerY = 180;

  for (let lat = -75; lat <= 75; lat += 15) {
    const phi = (lat * Math.PI) / 180;
    const ringR = Math.cos(phi) * radius;
    const y = centerY + Math.sin(phi) * radius;
    const count = Math.max(6, Math.round(24 * Math.cos(phi)));
    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 2;
      const x = centerX + Math.sin(theta) * ringR;
      const z = Math.cos(theta);
      if (z > -0.2) {
        dots.push({
          cx: Number(x.toFixed(1)),
          cy: Number(y.toFixed(1)),
          r: z > 0.45 ? 1.8 : 1.15,
          opacity: z > 0.45 ? 0.72 : 0.28,
        });
      }
    }
  }

  return (
    <div className="relative flex items-center justify-center">
      <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
      <svg
        viewBox="0 0 360 360"
        className="h-auto w-full max-w-[360px]"
        aria-hidden="true"
      >
        {/* Orbital rings */}
        <ellipse
          cx="180"
          cy="180"
          rx="162"
          ry="58"
          transform="rotate(-22 180 180)"
          fill="none"
          stroke="rgba(56, 189, 248, 0.24)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="154"
          ry="48"
          transform="rotate(26 180 180)"
          fill="none"
          stroke="rgba(245, 158, 11, 0.22)"
          strokeWidth="1"
        />
        <circle
          cx="180"
          cy="180"
          r="129"
          fill="none"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="1"
        />

        {/* Globe dots */}
        {dots.map((d, idx) => (
          <circle
            key={idx}
            cx={d.cx}
            cy={d.cy}
            r={d.r}
            fill="#38BDF8"
            fillOpacity={d.opacity}
          />
        ))}

        {/* Regional Compute Hub Nodes */}
        <g>
          <circle cx="122" cy="142" r="4.5" fill="#38BDF8" />
          <circle
            cx="122"
            cy="142"
            r="9"
            fill="none"
            stroke="rgba(56, 189, 248, 0.45)"
          />
          <circle cx="222" cy="128" r="4.5" fill="#38BDF8" />
          <circle
            cx="222"
            cy="128"
            r="9"
            fill="none"
            stroke="rgba(56, 189, 248, 0.45)"
          />
          <circle cx="252" cy="196" r="4" fill="#F59E0B" />
          <path
            d="M122 142 Q 178 96 222 128"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
          <path
            d="M222 128 Q 254 156 252 196"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="1.3"
            strokeOpacity="0.65"
          />
        </g>
      </svg>
    </div>
  );
}
