import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SalesModalProvider } from "@/components/SalesModalContext";
import { LiveTickerBar } from "@/components/LiveTickerBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AIcompFinBM | Institutional AI Compute Financial Benchmarks & Market Intelligence",
    template: "%s | AIcompFinBM",
  },
  description:
    "Standardized daily GPU price indices (CompIndex™), 36-month forward curves, and institutional benchmarks (CompMark™, CompPriceIQ™, CompSiteIQ™) across global AI compute markets.",
  metadataBase: new URL("https://aicompfinbm.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#06080D] text-slate-100 antialiased selection:bg-sky-400/30 selection:text-sky-200">
        <SalesModalProvider>
          <div className="flex min-h-screen flex-col">
            <LiveTickerBar />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </SalesModalProvider>
      </body>
    </html>
  );
}
