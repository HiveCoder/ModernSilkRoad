import { NextResponse } from "next/server";
import { z } from "zod";
import { listings, offers } from "@/lib/data";
import { detectPotentialFraud, estimateFairTrade } from "@/lib/ai";

const createOfferSchema = z.object({
  fromUserId: z.string().min(1),
  toUserId: z.string().min(1),
  targetListingId: z.string().min(1),
  offeredListingIds: z.array(z.string().min(1)).min(1),
  message: z.string().min(1).max(500)
});

export async function GET() {
  return NextResponse.json({ data: offers });
}

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = createOfferSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const target = listings.find((listing) => listing.id === parsed.data.targetListingId);
  const offeredItems = listings.filter((listing) => parsed.data.offeredListingIds.includes(listing.id));

  if (!target || offeredItems.length === 0) {
    return NextResponse.json({ error: "Listings not found" }, { status: 404 });
  }

  const estimate = estimateFairTrade(offeredItems, target);
  const fraud = detectPotentialFraud(
    {
      id: "temp",
      status: "pending",
      createdAt: new Date().toISOString(),
      fairTradeScore: estimate.fairnessScore,
      ...parsed.data
    },
    offeredItems,
    target
  );

  return NextResponse.json(
    {
      data: {
        id: `o${Date.now()}`,
        status: "pending",
        fairTradeScore: estimate.fairnessScore,
        ...parsed.data
      },
      ai: {
        estimate,
        fraud
      }
    },
    { status: 201 }
  );
}