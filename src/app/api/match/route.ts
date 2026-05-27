import { NextResponse } from "next/server";
import { z } from "zod";
import { listings } from "@/lib/data";
import { suggestTradeItems } from "@/lib/ai";

const matchQuerySchema = z.object({
  listingId: z.string().min(1)
});

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = matchQuerySchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const listing = listings.find((entry) => entry.id === parsed.data.listingId);
  if (!listing) {
    return NextResponse.json({ error: "Listing not found" }, { status: 404 });
  }

  const suggestions = suggestTradeItems(listings, listing);

  return NextResponse.json({
    data: suggestions,
    explanation:
      "Results are ranked by tag overlap, value gap, and listing availability to improve fair trade outcomes."
  });
}