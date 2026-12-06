export type Timeframe = "30D" | "90D" | "1Y" | "ALL";

export interface TickerItem {
  ticker: string;
  label: string;
  priceFormatted: string;
  unit: string;
  changePct: number;
  changeAbs: string;
  slug: string;
}

export interface IndexPoint {
  date: string;
  value: number;
  volumeIndex: number;
}

export interface CompIndexSeries {
  id: string;
  ticker: string;
  name: string;
  shortName: string;
  category: "GPU Neocloud" | "GPU Hyperscaler" | "Memory" | "LLM Token";
  unit: string;
  currentPrice: number;
  change24h: number;
  change7d: number;
  change30d: number;
  high52w: number;
  low52w: number;
  coverage: string;
  description: string;
  series: Record<Timeframe, IndexPoint[]>;
}

export interface ForwardCurvePoint {
  month: number;
  label: string;
  termRate: number;
  impliedForward: number;
  spreadBps: number;
}

export interface ForwardCurveModel {
  gpu: "H100" | "B200" | "A100";
  ticker: string;
  spotPrice: number;
  sixMonthTerm: number;
  sixMonthImplied: number;
  twelveMonthTerm: number;
  twelveMonthImplied: number;
  regime: "Backwardation" | "Contango" | "Mixed Inversion";
  regimeSummary: string;
  points: ForwardCurvePoint[];
}

export interface CompMarkBenchmark {
  id: string;
  provider: string;
  providerClass: "Neocloud" | "Hyperscaler";
  gpuModel: "H100 SXM" | "B200 SXM" | "H200 SXM" | "A100 80GB" | "MI300X";
  region: string;
  advertisedTflops: number;
  verifiedTflops: number;
  vramGb: number;
  verifiedThroughputTokSec: number;
  ttftMs: number;
  infinibandGbps: number;
  thermalDriftScore: number;
  compositeScore: number;
  hourlyIndexRate: number;
}

export type PriceIqGpu = "B200" | "H100 SXM" | "H200" | "A100 80GB" | "MI300X";
export type PriceIqRegion = "US-East" | "US-West" | "Europe" | "APAC";
export type PriceIqProviderClass = "Neocloud" | "Hyperscaler";
export type PriceIqTerm = "Spot" | "On-Demand" | "3-Mo" | "6-Mo" | "12-Mo";

export interface DatasetPack {
  id: string;
  name: string;
  ticker: string;
  category: string;
  coverage: string;
  cadence: string;
  format: string;
  rows: string;
  priceCents: number;
  priceLabel: string;
  description: string;
  sampleCsv: string;
  sampleJson: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  category: "Research Report" | "Market Note" | "Announcement" | "Methodology";
  date: string;
  readTime: string;
  title: string;
  summary: string;
  author: string;
  role: string;
  highlights: string[];
}

export const LIVE_TICKERS: TickerItem[] = [
  {
    ticker: "ACFH100RT",
    label: "H100 Neocloud",
    priceFormatted: "$3.19",
    unit: "/hr",
    changePct: 0.6,
    changeAbs: "+$0.02",
    slug: "ACFH100RT",
  },
  {
    ticker: "ACFB200RT",
    label: "B200 Neocloud",
    priceFormatted: "$6.85",
    unit: "/hr",
    changePct: 1.4,
    changeAbs: "+$0.09",
    slug: "ACFB200RT",
  },
  {
    ticker: "ACFA100RT",
    label: "A100 Neocloud",
    priceFormatted: "$1.68",
    unit: "/hr",
    changePct: -0.3,
    changeAbs: "-$0.01",
    slug: "ACFA100RT",
  },
  {
    ticker: "ACFH200RT",
    label: "H200 Neocloud",
    priceFormatted: "$4.12",
    unit: "/hr",
    changePct: 0.9,
    changeAbs: "+$0.04",
    slug: "ACFH200RT",
  },
  {
    ticker: "ACFLLMTK",
    label: "LLM Token Index",
    priceFormatted: "$1.42",
    unit: "/1M",
    changePct: -1.1,
    changeAbs: "-$0.02",
    slug: "ACFLLMTK",
  },
];

function generateTimeSeries(
  endPrice: number,
  startPrice: number,
  count: number,
  seed: number,
  volatility: number,
  mode: "days" | "months"
): IndexPoint[] {
  const points: IndexPoint[] = [];
  const baseDate = new Date("2026-12-01T00:00:00Z");

  for (let i = 0; i < count; i++) {
    const progress = count <= 1 ? 1 : i / (count - 1);
    const linear = startPrice + (endPrice - startPrice) * progress;
    const wave1 = Math.sin((i + seed) * 0.45) * volatility;
    const wave2 = Math.cos((i * 1.7 + seed) * 0.23) * (volatility * 0.55);
    // Anchor final point closely to endPrice
    const blend = i === count - 1 ? 0 : 1 - Math.pow(progress, 6) * 0.4;
    const raw = i === count - 1 ? endPrice : linear + (wave1 + wave2) * blend;
    const value = Number(Math.max(0.22, raw).toFixed(2));

    const d = new Date(baseDate);
    if (mode === "days") {
      d.setUTCDate(baseDate.getUTCDate() - (count - 1 - i));
    } else {
      d.setUTCMonth(baseDate.getUTCMonth() - (count - 1 - i));
    }

    const label =
      mode === "days"
        ? d.toISOString().slice(0, 10)
        : `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;

    points.push({
      date: label,
      value,
      volumeIndex: Math.round(78 + ((Math.sin(i + seed) + 1) * 18)),
    });
  }

  return points;
}

export const COMP_INDEX_SERIES: CompIndexSeries[] = [
  {
    id: "ACFH100RT",
    ticker: "ACFH100RT",
    name: "H100 Neocloud Rental Index",
    shortName: "H100 Neocloud",
    category: "GPU Neocloud",
    unit: "$/GPU-hr",
    currentPrice: 3.19,
    change24h: 0.6,
    change7d: 2.2,
    change30d: -4.8,
    high52w: 3.88,
    low52w: 2.94,
    coverage: "95% Neoclouds · 140+ SKUs",
    description:
      "Volume-weighted daily spot and short-term rental benchmark for NVIDIA H100 SXM5 80GB clusters across global Tier-1 & Tier-2 Neocloud operators.",
    series: {
      "30D": generateTimeSeries(3.19, 3.35, 30, 1, 0.09, "days"),
      "90D": generateTimeSeries(3.19, 3.49, 45, 3, 0.14, "days"),
      "1Y": generateTimeSeries(3.19, 3.82, 52, 5, 0.18, "days"),
      ALL: generateTimeSeries(3.19, 4.45, 48, 7, 0.25, "months"),
    },
  },
  {
    id: "ACFH100HY",
    ticker: "ACFH100HY",
    name: "H100 Hyperscaler Index",
    shortName: "H100 Hyperscaler",
    category: "GPU Hyperscaler",
    unit: "$/GPU-hr",
    currentPrice: 5.84,
    change24h: -0.2,
    change7d: -1.1,
    change30d: -6.4,
    high52w: 6.95,
    low52w: 5.52,
    coverage: "100% Major Hyperscalers",
    description:
      "Effective enterprise blended hourly rate for 8x H100 instances across AWS, Azure, GCP, and OCI adjusted for committed-spend discounts.",
    series: {
      "30D": generateTimeSeries(5.84, 6.24, 30, 9, 0.11, "days"),
      "90D": generateTimeSeries(5.84, 6.45, 45, 11, 0.15, "days"),
      "1Y": generateTimeSeries(5.84, 6.88, 52, 13, 0.22, "days"),
      ALL: generateTimeSeries(5.84, 7.8, 48, 15, 0.28, "months"),
    },
  },
  {
    id: "ACFH200RT",
    ticker: "ACFH200RT",
    name: "H200 Neocloud Rental Index",
    shortName: "H200 Neocloud",
    category: "GPU Neocloud",
    unit: "$/GPU-hr",
    currentPrice: 4.12,
    change24h: 0.9,
    change7d: 3.1,
    change30d: -2.1,
    high52w: 4.95,
    low52w: 3.85,
    coverage: "92% Neoclouds · 141GB HBM3e",
    description:
      "Daily clearing benchmark for NVIDIA H200 SXM 141GB HBM3e deployments optimized for high-context inference and trillion-parameter training.",
    series: {
      "30D": generateTimeSeries(4.12, 4.21, 30, 17, 0.1, "days"),
      "90D": generateTimeSeries(4.12, 4.48, 45, 19, 0.14, "days"),
      "1Y": generateTimeSeries(4.12, 4.92, 52, 21, 0.2, "days"),
      ALL: generateTimeSeries(4.12, 5.25, 36, 23, 0.24, "months"),
    },
  },
  {
    id: "ACFA100RT",
    ticker: "ACFA100RT",
    name: "A100 Neocloud Rental Index",
    shortName: "A100 Neocloud",
    category: "GPU Neocloud",
    unit: "$/GPU-hr",
    currentPrice: 1.68,
    change24h: -0.3,
    change7d: -1.8,
    change30d: -7.2,
    high52w: 2.15,
    low52w: 1.58,
    coverage: "95% Neoclouds · 80GB SXM4",
    description:
      "Benchmark rate for mature NVIDIA A100 80GB SXM4 capacity, serving as the primary reference for secondary hardware valuation and debt underwriting.",
    series: {
      "30D": generateTimeSeries(1.68, 1.81, 30, 25, 0.05, "days"),
      "90D": generateTimeSeries(1.68, 1.92, 45, 27, 0.08, "days"),
      "1Y": generateTimeSeries(1.68, 2.12, 52, 29, 0.1, "days"),
      ALL: generateTimeSeries(1.68, 2.95, 72, 31, 0.15, "months"),
    },
  },
  {
    id: "ACFA100HY",
    ticker: "ACFA100HY",
    name: "A100 Hyperscaler Index",
    shortName: "A100 Hyperscaler",
    category: "GPU Hyperscaler",
    unit: "$/GPU-hr",
    currentPrice: 3.42,
    change24h: -0.1,
    change7d: -0.6,
    change30d: -3.5,
    high52w: 3.85,
    low52w: 3.31,
    coverage: "100% Major Hyperscalers",
    description:
      "Hyperscaler A100 80GB on-demand and 1-year reserved effective hourly index reflecting institutional enterprise cloud procurement spreads.",
    series: {
      "30D": generateTimeSeries(3.42, 3.54, 30, 33, 0.06, "days"),
      "90D": generateTimeSeries(3.42, 3.63, 45, 35, 0.08, "days"),
      "1Y": generateTimeSeries(3.42, 3.8, 52, 37, 0.1, "days"),
      ALL: generateTimeSeries(3.42, 4.18, 72, 39, 0.14, "months"),
    },
  },
  {
    id: "ACFB200RT",
    ticker: "ACFB200RT",
    name: "B200 Neocloud Rental Index",
    shortName: "B200 Neocloud",
    category: "GPU Neocloud",
    unit: "$/GPU-hr",
    currentPrice: 6.85,
    change24h: 1.4,
    change7d: 4.8,
    change30d: 8.9,
    high52w: 7.42,
    low52w: 5.9,
    coverage: "Frontier Neoclouds · Blackwell",
    description:
      "Frontier compute benchmark tracking early-delivery NVIDIA Blackwell B200 192GB HBM3e liquid-cooled rack capacity.",
    series: {
      "30D": generateTimeSeries(6.85, 6.29, 30, 41, 0.18, "days"),
      "90D": generateTimeSeries(6.85, 6.08, 45, 43, 0.22, "days"),
      "1Y": generateTimeSeries(6.85, 6.15, 52, 45, 0.3, "days"),
      ALL: generateTimeSeries(6.85, 6.2, 24, 47, 0.35, "months"),
    },
  },
  {
    id: "ACFMI300RT",
    ticker: "ACFMI300RT",
    name: "MI300X Neocloud Rental Index",
    shortName: "MI300X Neocloud",
    category: "GPU Neocloud",
    unit: "$/GPU-hr",
    currentPrice: 2.74,
    change24h: 0.4,
    change7d: -0.9,
    change30d: -5.1,
    high52w: 3.38,
    low52w: 2.61,
    coverage: "Neoclouds · 192GB HBM3",
    description:
      "Daily pricing benchmark for AMD Instinct MI300X 192GB nodes deployed across multi-tenant AI inference and fine-tuning clouds.",
    series: {
      "30D": generateTimeSeries(2.74, 2.89, 30, 49, 0.08, "days"),
      "90D": generateTimeSeries(2.74, 3.04, 45, 51, 0.11, "days"),
      "1Y": generateTimeSeries(2.74, 3.35, 52, 53, 0.14, "days"),
      ALL: generateTimeSeries(2.74, 3.65, 30, 55, 0.18, "months"),
    },
  },
  {
    id: "ACFRAM6",
    ticker: "ACFRAM6",
    name: "RAM Index (GDDR6 / HBM Equivalent)",
    shortName: "RAM Index (GDDR6)",
    category: "Memory",
    unit: "$/GB-mo",
    currentPrice: 0.48,
    change24h: 0.8,
    change7d: 2.1,
    change30d: 5.6,
    high52w: 0.51,
    low52w: 0.39,
    coverage: "Global DRAM & Memory Brokers",
    description:
      "Tracks spot memory bandwidth and high-density GDDR6/DDR5 server memory allocation pricing across AI inference nodes.",
    series: {
      "30D": generateTimeSeries(0.48, 0.45, 30, 57, 0.02, "days"),
      "90D": generateTimeSeries(0.48, 0.43, 45, 59, 0.02, "days"),
      "1Y": generateTimeSeries(0.48, 0.4, 52, 61, 0.03, "days"),
      ALL: generateTimeSeries(0.48, 0.62, 84, 63, 0.04, "months"),
    },
  },
  {
    id: "ACFLLMTK",
    ticker: "ACFLLMTK",
    name: "LLM Token Expenditure Index",
    shortName: "LLM Token Index",
    category: "LLM Token",
    unit: "$/1M tokens",
    currentPrice: 1.42,
    change24h: -1.1,
    change7d: -3.4,
    change30d: -12.8,
    high52w: 2.45,
    low52w: 1.38,
    coverage: "Blended Frontier & Open Models",
    description:
      "Composite weighted index of blended 3:1 input-to-output token execution cost across leading commercial and open-weight endpoints.",
    series: {
      "30D": generateTimeSeries(1.42, 1.63, 30, 65, 0.05, "days"),
      "90D": generateTimeSeries(1.42, 1.88, 45, 67, 0.08, "days"),
      "1Y": generateTimeSeries(1.42, 2.42, 52, 69, 0.12, "days"),
      ALL: generateTimeSeries(1.42, 4.95, 36, 71, 0.25, "months"),
    },
  },
  {
    id: "ACFOTK",
    ticker: "ACFOTK",
    name: "Open LLM Token Index",
    shortName: "Open LLM Token",
    category: "LLM Token",
    unit: "$/1M tokens",
    currentPrice: 0.58,
    change24h: -1.6,
    change7d: -4.2,
    change30d: -15.3,
    high52w: 1.12,
    low52w: 0.56,
    coverage: "Llama / DeepSeek / Qwen / Mistral APIs",
    description:
      "Tracks clearing prices per 1M tokens across serverless open-weight inference providers running FP8 quantized weights.",
    series: {
      "30D": generateTimeSeries(0.58, 0.68, 30, 73, 0.03, "days"),
      "90D": generateTimeSeries(0.58, 0.81, 45, 75, 0.04, "days"),
      "1Y": generateTimeSeries(0.58, 1.1, 52, 77, 0.06, "days"),
      ALL: generateTimeSeries(0.58, 2.15, 36, 79, 0.12, "months"),
    },
  },
  {
    id: "ACFPTK",
    ticker: "ACFPTK",
    name: "Proprietary LLM Token Index",
    shortName: "Proprietary LLM Token",
    category: "LLM Token",
    unit: "$/1M tokens",
    currentPrice: 2.95,
    change24h: -0.5,
    change7d: -1.9,
    change30d: -8.4,
    high52w: 4.6,
    low52w: 2.9,
    coverage: "Tier-1 Closed Frontier Labs",
    description:
      "Tracks flagship reasoning and multimodal API token pricing across major proprietary model providers.",
    series: {
      "30D": generateTimeSeries(2.95, 3.22, 30, 81, 0.08, "days"),
      "90D": generateTimeSeries(2.95, 3.65, 45, 83, 0.12, "days"),
      "1Y": generateTimeSeries(2.95, 4.55, 52, 85, 0.18, "days"),
      ALL: generateTimeSeries(2.95, 8.4, 36, 87, 0.35, "months"),
    },
  },
];

function buildForwardPoints(
  spot: number,
  sixTerm: number,
  twelveTerm: number,
  floor: number,
  skew: number
): ForwardCurvePoint[] {
  const points: ForwardCurvePoint[] = [];
  for (let m = 0; m <= 36; m++) {
    const t = m / 36;
    // Smooth exponential decay toward terminal floor + slight seasonal oscillation
    const termRate = Number(
      (
        floor +
        (spot - floor) * Math.exp(-1.55 * t) +
        (m <= 6 ? ((sixTerm - spot) * (m / 6)) * 0.12 : 0)
      ).toFixed(2)
    );
    // No-arbitrage implied forward dips below term structure in front-end then crosses in back-end
    const impliedBase =
      floor * 0.92 +
      (spot - floor * 0.92) * Math.exp(-2.15 * t) +
      Math.sin(t * Math.PI * 1.1) * skew;
    const impliedForward = Number(Math.max(floor * 0.72, impliedBase).toFixed(2));
    const spreadBps = Math.round((impliedForward - termRate) * 100);

    points.push({
      month: m,
      label: `M${m}`,
      termRate: m === 6 ? sixTerm : m === 12 ? twelveTerm : termRate,
      impliedForward,
      spreadBps,
    });
  }
  return points;
}

export const FORWARD_CURVES: Record<"H100" | "B200" | "A100", ForwardCurveModel> = {
  H100: {
    gpu: "H100",
    ticker: "ACFH100FC",
    spotPrice: 3.19,
    sixMonthTerm: 2.86,
    sixMonthImplied: 2.61,
    twelveMonthTerm: 2.54,
    twelveMonthImplied: 2.28,
    regime: "Backwardation",
    regimeSummary:
      "Front-month H100 Neocloud contracts trade in mild backwardation (-25 bps/mo) as Blackwell rack deliveries expand secondary Hopper supply.",
    points: buildForwardPoints(3.19, 2.86, 2.54, 1.48, -0.09),
  },
  B200: {
    gpu: "B200",
    ticker: "ACFB200FC",
    spotPrice: 6.85,
    sixMonthTerm: 6.42,
    sixMonthImplied: 6.68,
    twelveMonthTerm: 5.78,
    twelveMonthImplied: 5.52,
    regime: "Mixed Inversion",
    regimeSummary:
      "Months 1–7 exhibit short-term contango driven by liquid-cooled substation bottlenecks before converging toward long-run amortization curves.",
    points: buildForwardPoints(6.85, 6.42, 5.78, 3.25, 0.34),
  },
  A100: {
    gpu: "A100",
    ticker: "ACFA100FC",
    spotPrice: 1.68,
    sixMonthTerm: 1.56,
    sixMonthImplied: 1.49,
    twelveMonthTerm: 1.42,
    twelveMonthImplied: 1.34,
    regime: "Backwardation",
    regimeSummary:
      "Mature A100 80GB capacity displays shallow, predictable depreciation suitable for 24–36 month residual value and debt-service modeling.",
    points: buildForwardPoints(1.68, 1.56, 1.42, 0.88, -0.05),
  },
};

export const COMPMARK_BENCHMARKS: CompMarkBenchmark[] = [
  {
    id: "cm-1",
    provider: "CoreWeave (US-East)",
    providerClass: "Neocloud",
    gpuModel: "H100 SXM",
    region: "US-East",
    advertisedTflops: 1979,
    verifiedTflops: 1864,
    vramGb: 80,
    verifiedThroughputTokSec: 3420,
    ttftMs: 44,
    infinibandGbps: 3120,
    thermalDriftScore: 96,
    compositeScore: 95.4,
    hourlyIndexRate: 3.24,
  },
  {
    id: "cm-2",
    provider: "Nebius AI (EU-North)",
    providerClass: "Neocloud",
    gpuModel: "B200 SXM",
    region: "Europe",
    advertisedTflops: 4500,
    verifiedTflops: 4290,
    vramGb: 192,
    verifiedThroughputTokSec: 6980,
    ttftMs: 28,
    infinibandGbps: 6180,
    thermalDriftScore: 98,
    compositeScore: 98.1,
    hourlyIndexRate: 6.79,
  },
  {
    id: "cm-3",
    provider: "Lambda Cloud (US-West)",
    providerClass: "Neocloud",
    gpuModel: "H100 SXM",
    region: "US-West",
    advertisedTflops: 1979,
    verifiedTflops: 1821,
    vramGb: 80,
    verifiedThroughputTokSec: 3310,
    ttftMs: 49,
    infinibandGbps: 2980,
    thermalDriftScore: 93,
    compositeScore: 93.2,
    hourlyIndexRate: 3.12,
  },
  {
    id: "cm-4",
    provider: "AWS EC2 P5 (us-east-1)",
    providerClass: "Hyperscaler",
    gpuModel: "H100 SXM",
    region: "US-East",
    advertisedTflops: 1979,
    verifiedTflops: 1848,
    vramGb: 80,
    verifiedThroughputTokSec: 3365,
    ttftMs: 46,
    infinibandGbps: 3200,
    thermalDriftScore: 97,
    compositeScore: 95.8,
    hourlyIndexRate: 5.92,
  },
  {
    id: "cm-5",
    provider: "Crusoe Cloud (Nordic Hydro)",
    providerClass: "Neocloud",
    gpuModel: "H200 SXM",
    region: "Europe",
    advertisedTflops: 1979,
    verifiedTflops: 1902,
    vramGb: 141,
    verifiedThroughputTokSec: 4180,
    ttftMs: 36,
    infinibandGbps: 3150,
    thermalDriftScore: 99,
    compositeScore: 97.0,
    hourlyIndexRate: 4.08,
  },
  {
    id: "cm-6",
    provider: "GCP A3 Mega (us-central1)",
    providerClass: "Hyperscaler",
    gpuModel: "H100 SXM",
    region: "US-East",
    advertisedTflops: 1979,
    verifiedTflops: 1810,
    vramGb: 80,
    verifiedThroughputTokSec: 3250,
    ttftMs: 52,
    infinibandGbps: 2860,
    thermalDriftScore: 95,
    compositeScore: 92.7,
    hourlyIndexRate: 5.74,
  },
  {
    id: "cm-7",
    provider: "TensorWave (US-West)",
    providerClass: "Neocloud",
    gpuModel: "MI300X",
    region: "US-West",
    advertisedTflops: 2610,
    verifiedTflops: 2345,
    vramGb: 192,
    verifiedThroughputTokSec: 3790,
    ttftMs: 41,
    infinibandGbps: 2890,
    thermalDriftScore: 92,
    compositeScore: 91.8,
    hourlyIndexRate: 2.71,
  },
  {
    id: "cm-8",
    provider: "Vultr Cloud GPU (APAC)",
    providerClass: "Neocloud",
    gpuModel: "A100 80GB",
    region: "APAC",
    advertisedTflops: 624,
    verifiedTflops: 589,
    vramGb: 80,
    verifiedThroughputTokSec: 1640,
    ttftMs: 74,
    infinibandGbps: 1540,
    thermalDriftScore: 94,
    compositeScore: 90.4,
    hourlyIndexRate: 1.72,
  },
];

export function computePriceIqDistribution(params: {
  gpu: PriceIqGpu;
  region: PriceIqRegion;
  providerClass: PriceIqProviderClass;
  term: PriceIqTerm;
}) {
  const baseByGpu: Record<PriceIqGpu, number> = {
    B200: 6.85,
    "H100 SXM": 3.19,
    H200: 4.12,
    "A100 80GB": 1.68,
    MI300X: 2.74,
  };
  const regionMultiplier: Record<PriceIqRegion, number> = {
    "US-East": 1.0,
    "US-West": 1.03,
    Europe: 1.06,
    APAC: 1.11,
  };
  const classMultiplier: Record<PriceIqProviderClass, number> = {
    Neocloud: 1.0,
    Hyperscaler: 1.76,
  };
  const termMultiplier: Record<PriceIqTerm, number> = {
    Spot: 0.78,
    "On-Demand": 1.0,
    "3-Mo": 0.91,
    "6-Mo": 0.84,
    "12-Mo": 0.74,
  };

  const p50 = Number(
    (
      baseByGpu[params.gpu] *
      regionMultiplier[params.region] *
      classMultiplier[params.providerClass] *
      termMultiplier[params.term]
    ).toFixed(2)
  );
  const spreadFactor = params.providerClass === "Neocloud" ? 0.19 : 0.14;
  const p10 = Number((p50 * (1 - spreadFactor)).toFixed(2));
  const p25 = Number((p50 * (1 - spreadFactor * 0.52)).toFixed(2));
  const p75 = Number((p50 * (1 + spreadFactor * 0.58)).toFixed(2));
  const p90 = Number((p50 * (1 + spreadFactor * 1.15)).toFixed(2));

  return {
    p10,
    p25,
    p50,
    p75,
    p90,
    observedQuotes: params.providerClass === "Neocloud" ? 142 : 38,
    interquartileSpread: Number((p75 - p25).toFixed(2)),
  };
}

export const DATASET_CATALOG: DatasetPack[] = [
  {
    id: "pack-gpu-8yr",
    name: "Historical GPU Pricing Dataset (8-Yr CSV)",
    ticker: "ACF-HIST-8Y",
    category: "Historical Time Series",
    coverage: "3.5M+ Datapoints · H100, H200, B200, A100, MI300X, V100",
    cadence: "Daily 16:00 EST Settlement",
    format: "CSV + Parquet",
    rows: "3,540,000+ rows",
    priceCents: 49000,
    priceLabel: "$490",
    description:
      "Complete 8-year normalized dataset across 95% of Neoclouds and 100% of Hyperscalers with spot, on-demand, and committed-term splits.",
    sampleCsv: `date,ticker,gpu_model,provider_class,region,p10_usd_hr,median_usd_hr,p90_usd_hr,volume_weight
2026-12-01,ACFH100RT,H100 SXM5,Neocloud,US-East,2.68,3.19,3.84,0.94
2026-12-01,ACFB200RT,B200 SXM,Neocloud,US-East,6.12,6.85,7.90,0.88
2026-12-01,ACFA100RT,A100 80GB,Neocloud,Global,1.39,1.68,2.04,0.97`,
    sampleJson: `{
  "feed": "AIcompFinBM Institutional Dataset",
  "settlement": "2026-12-01T21:00:00Z",
  "records": [
    { "ticker": "ACFH100RT", "medianUsdHr": 3.19, "p10": 2.68, "p90": 3.84, "delta24hPct": 0.6 },
    { "ticker": "ACFB200RT", "medianUsdHr": 6.85, "p10": 6.12, "p90": 7.90, "delta24hPct": 1.4 }
  ]
}`,
  },
  {
    id: "pack-api-bundle",
    name: "Full Index & Forward Curve API Bundle (1-Month Pass)",
    ticker: "ACF-API-30D",
    category: "REST API + Curve Feed",
    coverage: "All 17 Index & 36-Month Forward Curve Series",
    cadence: "Real-Time + Daily 16:00 EST",
    format: "REST JSON + CSV",
    rows: "Unlimited queries / 30 days",
    priceCents: 125000,
    priceLabel: "$1,250",
    description:
      "Programmatic REST API key granting 30-day access to all 11 CompIndex™ series, 36-month Forward Curves, and Token Market Pulse feeds.",
    sampleCsv: `date,curve_ticker,tenor_month,term_rate_usd_hr,implied_forward_usd_hr,spread_bps
2026-12-01,ACFH100FC,0,3.19,3.19,0
2026-12-01,ACFH100FC,6,2.86,2.61,-25
2026-12-01,ACFH100FC,12,2.54,2.28,-26`,
    sampleJson: `{
  "endpoint": "/v1/curves/ACFH100FC",
  "regime": "Backwardation",
  "tenors": [
    { "month": 0, "termRate": 3.19, "impliedForward": 3.19 },
    { "month": 6, "termRate": 2.86, "impliedForward": 2.61 },
    { "month": 12, "termRate": 2.54, "impliedForward": 2.28 }
  ]
}`,
  },
  {
    id: "pack-siteiq-25",
    name: "CompSiteIQ™ 25-Site Underwriting Credit Pack",
    ticker: "ACF-SITE-25",
    category: "Data Center & ESG",
    coverage: "25 Institutional Facility & Carbon Audits",
    cadence: "On-Demand Instant Generation",
    format: "PDF Brief + JSON + CSV",
    rows: "25 Underwriting Credits",
    priceCents: 29900,
    priceLabel: "$299",
    description:
      "Underwrite 25 AI data center footprints with CompSiteIQ™ deployable GPU capacity curves and CompCarbon™ Scope 2 emissions certificates.",
    sampleCsv: `facility_id,region,it_mw,pue,deployable_h100,kg_co2e_gpu_hr,est_annual_yield_usd
FAC-US-EAST-04,US-East,48.0,1.22,38400,0.284,78420000
FAC-NORDIC-01,Europe,64.0,1.14,54800,0.042,118910000`,
    sampleJson: `{
  "facility": "FAC-NORDIC-01",
  "powerMw": 64.0,
  "pue": 1.14,
  "deployableGpus": { "H100_SXM": 54800, "B200_SXM": 38200 },
  "compCarbon": { "kgCo2ePerGpuHr": 0.042, "esgRating": "AAA" }
}`,
  },
];

export const NEWSROOM_ARTICLES: NewsArticle[] = [
  {
    id: "nr-1",
    slug: "gpu-forward-curves-pricing-compute-tradable-commodity",
    category: "Research Report",
    date: "November 26, 2026",
    readTime: "8 min read",
    title: "GPU Forward Curves: Pricing Compute as a Tradable Commodity",
    summary:
      "How quantitative desks derive no-arbitrage implied forward rates from multi-tenor Neocloud rental contracts and hardware residual schedules.",
    author: "Dr. Elena Vance",
    role: "Head of Quantitative Research, AIcompFinBM",
    highlights: [
      "Derives 36-month term structures from 140+ live Neocloud and Hyperscaler rate cards.",
      "Demonstrates how H100 backwardation (-25 bps/mo) signals rational Blackwell capacity substitution.",
      "Provides hedging ratios for GPU-collateralized credit facilities and structured compute notes.",
    ],
  },
  {
    id: "nr-2",
    slug: "iosco-principles-alignment-compindex",
    category: "Announcement",
    date: "November 14, 2026",
    readTime: "4 min read",
    title: "AIcompFinBM Completes Independent IOSCO Financial Benchmark Assurance",
    summary:
      "All 17 CompIndex™ GPU, RAM, and LLM Token benchmark series pass third-party governance, auditability, and anti-manipulation controls.",
    author: "Marcus Sterling",
    role: "Chief Index Officer, AIcompFinBM",
    highlights: [
      "Independent verification of daily 16:00 EST settlement windows and outlier winsorization.",
      "Full audit trail across 3.5M+ validated historical pricing datapoints.",
      "Enables cash-settled compute swaps and institutional index licensing.",
    ],
  },
  {
    id: "nr-3",
    slug: "b200-vs-h200-token-economics-q4",
    category: "Market Note",
    date: "October 29, 2026",
    readTime: "6 min read",
    title: "Q4 Inference Arbitrage: B200 Liquidity Premiums vs. ACFLLMTK Compression",
    summary:
      "While B200 hourly rates rose +8.9% over 30 days due to substation constraints, Open LLM Token clearing costs fell -15.3% on FP8 efficiency gains.",
    author: "Kenji Takahashi",
    role: "Senior Compute Markets Strategist",
    highlights: [
      "CompMark™ telemetry reveals 2.04x verified token throughput on B200 SXM vs. H100 SXM.",
      "Neocloud vs. Hyperscaler spread remains widest on H100 SXM at 1.83x.",
      "CompPriceIQ™ P10-P90 dispersion narrows 14% for 12-month committed contracts.",
    ],
  },
  {
    id: "nr-4",
    slug: "compcarbon-scope2-gpu-underwriting",
    category: "Methodology",
    date: "October 11, 2026",
    readTime: "5 min read",
    title: "Introducing CompCarbon™: Hourly Marginal Grid Emissions for AI Clusters",
    summary:
      "Standardizing kg CO2e per GPU-hour across 42 regional power grids to satisfy EU CSRD and institutional green-bond covenants.",
    author: "Sofia Lindqvist",
    role: "Director of Infrastructure & ESG Analytics",
    highlights: [
      "Combines real PUE telemetry with regional grid carbon intensity curves.",
      "Nordic hydro deployments achieve 0.04 kg CO2e/GPU-hr vs. 0.41 kg global average.",
      "Integrated directly into CompSiteIQ™ facility underwriting reports.",
    ],
  },
];

export interface ComparisonRow {
  category: "DATA" | "BENCHMARK" | "API & EXPORT";
  feature: string;
  basic: "yes" | "limited" | "no";
  basicNote?: string;
  pro: "yes" | "limited" | "no";
  proNote?: string;
  enterprise: "yes" | "limited" | "no";
  enterpriseNote?: string;
}

export const COMPARISON_MATRIX: ComparisonRow[] = [
  {
    category: "DATA",
    feature: "CompIndex™ (GPU, RAM & LLM Token Indices)",
    basic: "limited",
    basicNote: "30-day history",
    pro: "yes",
    proNote: "Full 8-yr history",
    enterprise: "yes",
    enterpriseNote: "Full history + licensing",
  },
  {
    category: "DATA",
    feature: "Market Trends & Spread Analytics",
    basic: "limited",
    basicNote: "No filters",
    pro: "yes",
    proNote: "Full filters & charts",
    enterprise: "yes",
    enterpriseNote: "Custom feeds",
  },
  {
    category: "DATA",
    feature: "GPU Forward Curve (Term vs. Implied)",
    basic: "limited",
    basicNote: "6M fixed date",
    pro: "yes",
    proNote: "36M + date picker",
    enterprise: "yes",
    enterpriseNote: "36M + settlement feed",
  },
  {
    category: "DATA",
    feature: "GPU Residual Value Curves (H100, A100, B200)",
    basic: "limited",
    basicNote: "3-month horizon",
    pro: "yes",
    proNote: "Full horizon",
    enterprise: "yes",
    enterpriseNote: "Audit-ready schedules",
  },
  {
    category: "DATA",
    feature: "CompPriceIQ™ Regional Distribution Simulator",
    basic: "limited",
    basicNote: "Sample preview",
    pro: "yes",
    proNote: "Unlimited P10–P90",
    enterprise: "yes",
    enterpriseNote: "Batch quote API",
  },
  {
    category: "DATA",
    feature: "CompSiteIQ™ & CompCarbon™ Underwriting",
    basic: "limited",
    basicNote: "1 credit / day",
    pro: "yes",
    proNote: "Unlimited",
    enterprise: "yes",
    enterpriseNote: "Portfolio ESG exports",
  },
  {
    category: "BENCHMARK",
    feature: "CompMark™ Cluster & Inference Dashboard",
    basic: "limited",
    basicNote: "QuickMark suite",
    pro: "yes",
    proNote: "Full dashboard",
    enterprise: "yes",
    enterpriseNote: "Multi-node enterprise",
  },
  {
    category: "BENCHMARK",
    feature: "Verified InfiniBand & Thermal Drift Telemetry",
    basic: "no",
    pro: "yes",
    proNote: "All public clouds",
    enterprise: "yes",
    enterpriseNote: "Private cluster agent",
  },
  {
    category: "API & EXPORT",
    feature: "Raw CSV Downloads & REST API Endpoints",
    basic: "no",
    pro: "limited",
    proNote: "Sample CSV export",
    enterprise: "yes",
    enterpriseNote: "Full REST API & S3",
  },
  {
    category: "API & EXPORT",
    feature: "Settlement Index Licensing & Dedicated Support",
    basic: "no",
    pro: "no",
    enterprise: "yes",
    enterpriseNote: "SLA + Quant desk",
  },
];

export const PRICING_FAQS = [
  {
    q: "How does the 7-day Pro free trial work?",
    a: "Your Pro trial unlocks immediate full access to all 17 CompIndex™ series, 36-month Forward Curves, unlimited CompPriceIQ™ & CompSiteIQ™ tools, and the full CompMark™ Dashboard. You owe $0 today and can cancel anytime inside the Stripe Customer Portal before Day 7.",
  },
  {
    q: "What happens if I cancel my Pro trial before Day 7?",
    a: "You will not be charged, and your workspace automatically transitions to the Basic (Free Forever) tier—retaining 30-day CompIndex™ history, 6-month fixed-date Forward Curve access, and 1 CompSiteIQ™ underwriting credit per day.",
  },
  {
    q: "How are AIcompFinBM indices calculated and settled?",
    a: "Every daily index is computed from verified order-book quotes, executed cluster contracts, and programmatic provider telemetry across 95% of Neoclouds and 100% of Hyperscalers, settled daily at 16:00 EST under IOSCO-aligned methodology.",
  },
  {
    q: "Can we use CompIndex™ or Forward Curves to settle swaps or debt covenants?",
    a: "Yes. Enterprise / Institutional License subscribers receive commercial index licensing rights for derivatives settlement, GPU-backed debt underwriting, and external LP reporting.",
  },
  {
    q: "Do one-time Dataset Packs require an active Pro subscription?",
    a: "No. Historical GPU Pricing Datasets, the 1-Month API Bundle, and CompSiteIQ™ 25-Site Credit Packs can be purchased standalone via Stripe one-time checkout.",
  },
];
