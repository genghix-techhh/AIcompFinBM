import type { Metadata } from "next";
import { PortalClient } from "@/components/PortalClient";

export const metadata: Metadata = {
  title: "Client Portal — AIcompFinBM Intelligence Terminal",
  description:
    "AIcompFinBM interactive client intelligence terminal featuring live CompIndex™ watchlists, CompPriceIQ™ lookups, CSV exports, and Stripe billing management.",
};

export default function PortalPage() {
  return (
    <div className="bg-[#06080D] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PortalClient />
      </div>
    </div>
  );
}
