import type { Metadata } from "next";
import { getAuthenticatedAdmin } from "@/lib/adminAuth";
import { AdminClient } from "@/components/AdminClient";

export const metadata: Metadata = {
  title: "Admin Console — AIcompFinBM",
  description:
    "Authenticated institutional administrator dashboard for Stripe billing, subscriptions, customers, and sales inquiries.",
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const auth = await getAuthenticatedAdmin();

  return (
    <div className="bg-[#06080D] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdminClient
          initialAuthenticated={auth.authenticated}
          initialEmail={auth.email}
        />
      </div>
    </div>
  );
}
