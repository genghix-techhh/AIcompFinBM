"use client";

import React from "react";
import { ChevronRight } from "lucide-react";
import { useSalesModal } from "./SalesModalContext";

interface TalkToSalesButtonProps {
  label?: string;
  topic?: string;
  className?: string;
}

export function TalkToSalesButton({
  label = "Talk to Sales",
  topic = "Institutional Sales Inquiry",
  className = "inline-flex items-center gap-1.5 rounded-full border border-sky-400/50 px-6 py-3 text-sm font-semibold text-sky-300 transition hover:border-sky-400 hover:bg-sky-400/10 hover:text-white",
}: TalkToSalesButtonProps) {
  const { openSalesModal } = useSalesModal();

  return (
    <button
      type="button"
      onClick={() => openSalesModal(topic)}
      className={className}
    >
      {label}
      <ChevronRight className="h-4 w-4" />
    </button>
  );
}
