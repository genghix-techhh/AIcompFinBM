export interface SalesLead {
  id: string;
  fullName: string;
  workEmail: string;
  institution: string;
  segment: string;
  topic: string;
  notes: string;
  createdAt: string;
  status: "New" | "Desk Reviewing";
}

const globalForLeads = globalThis as unknown as {
  aicompfinbmLeads?: SalesLead[];
};

function getLeadStore(): SalesLead[] {
  if (!globalForLeads.aicompfinbmLeads) {
    globalForLeads.aicompfinbmLeads = [
      {
        id: "lead-seed-1",
        fullName: "Jonathan Vance",
        workEmail: "jvance@meridiancap.com",
        institution: "Meridian Infrastructure Credit",
        segment: "Infrastructure Credit / Private Equity",
        topic: "Enterprise Index & API Licensing",
        notes: "Evaluating ACFH100RT & 36M Forward Curve for GPU debt covenants.",
        createdAt: "2026-12-05T14:20:00.000Z",
        status: "Desk Reviewing",
      },
      {
        id: "lead-seed-2",
        fullName: "Hannah Lindstrom",
        workEmail: "hlindstrom@nordicgrid.io",
        institution: "NordicGrid Compute Partners",
        segment: "Data Center / Neocloud Operator",
        topic: "CompMark™ Enterprise & CompCarbon™ Audit",
        notes: "48MW hydro cluster certification for institutional tenants.",
        createdAt: "2026-12-05T17:45:00.000Z",
        status: "New",
      },
    ];
  }
  return globalForLeads.aicompfinbmLeads;
}

export function listSalesLeads(): SalesLead[] {
  return [...getLeadStore()];
}

export function addSalesLead(
  lead: Omit<SalesLead, "id" | "createdAt" | "status">
): SalesLead {
  const store = getLeadStore();
  const entry: SalesLead = {
    ...lead,
    id: `lead-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: "New",
  };
  store.unshift(entry);
  return entry;
}
