import Link from "next/link";
import { LIVE_TICKERS } from "@/data/marketData";

export function LiveTickerBar() {
  const repeated = [...LIVE_TICKERS, ...LIVE_TICKERS];

  return (
    <div className="border-b border-white/[0.08] bg-[#090D16] text-xs">
      <div className="mx-auto flex max-w-7xl items-center">
        <div className="hidden shrink-0 items-center gap-2 border-r border-white/[0.08] bg-[#0D111A] px-4 py-2 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-wider text-sky-400">
            CompIndex™ Live
          </span>
        </div>
        <div className="relative flex-1 overflow-hidden py-2">
          <div className="animate-ticker flex items-center gap-8 px-4">
            {repeated.map((item, idx) => {
              const positive = item.changePct >= 0;
              return (
                <Link
                  key={`${item.ticker}-${idx}`}
                  href={`/products/comp-index?ticker=${item.slug}`}
                  className="inline-flex shrink-0 items-center gap-2 text-slate-300 transition hover:text-white"
                >
                  <span className="font-mono-tabular font-semibold text-white">
                    {item.ticker}
                  </span>
                  <span className="font-mono-tabular text-slate-200">
                    {item.priceFormatted}
                    <span className="text-slate-500">{item.unit}</span>
                  </span>
                  <span
                    className={`font-mono-tabular font-medium ${
                      positive ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {positive ? "+" : ""}
                    {item.changePct.toFixed(1)}%
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
        <Link
          href="/newsroom"
          className="hidden shrink-0 border-l border-white/[0.08] px-4 py-2 font-mono-tabular text-[11px] text-slate-400 transition hover:text-sky-400 lg:inline-flex"
        >
          IOSCO Examined →
        </Link>
      </div>
    </div>
  );
}
