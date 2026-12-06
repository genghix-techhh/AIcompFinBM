import { NextRequest, NextResponse } from "next/server";
import { addSalesLead } from "@/lib/salesLeads";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      fullName?: string;
      workEmail?: string;
      institution?: string;
      segment?: string;
      topic?: string;
      notes?: string;
    };

    if (!body.fullName || !body.workEmail || !body.institution) {
      return NextResponse.json(
        { error: "Full name, work email, and organization are required." },
        { status: 400 }
      );
    }

    const created = addSalesLead({
      fullName: body.fullName.trim(),
      workEmail: body.workEmail.trim(),
      institution: body.institution.trim(),
      segment: body.segment ?? "Financial Institution / Trading Desk",
      topic: body.topic ?? "Institutional Sales Inquiry",
      notes: body.notes ?? "",
    });

    return NextResponse.json({ ok: true, lead: created });
  } catch {
    return NextResponse.json(
      { error: "Unable to record sales inquiry." },
      { status: 400 }
    );
  }
}
