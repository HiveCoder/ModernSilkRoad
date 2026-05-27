import { NextResponse } from "next/server";
import { z } from "zod";
import { listings, users } from "@/lib/data";
import type { UserProfile } from "@/types";

const createListingSchema = z.object({
  ownerId: z.string().min(1).default("guest"),
  ownerName: z.string().trim().min(2).max(40).optional(),
  title: z.string().min(3),
  description: z.string().min(10),
  category: z.string().min(2),
  tags: z.array(z.string()).default([]),
  condition: z.enum(["new", "like-new", "good", "fair", "well-used"]),
  wantedTags: z.array(z.string()).default([]),
  tradeValue: z.coerce.number().int().positive(),
  location: z.string().min(2),
  images: z.array(z.string().url()).min(1),
  videoUrl: z.string().min(1).optional()
});

function buildFallbackOwner(ownerId: string, ownerName?: string): UserProfile {
  const ownerSuffix = ownerId.replace(/^guest-?/, "").slice(0, 6).toUpperCase() || "GUEST";

  return {
    id: ownerId,
    name: ownerName || `Community Trader ${ownerSuffix}`,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
    bio: "Community member listing items on ModernSilkRoad.",
    city: "Local Area",
    rating: 4.5,
    reviewCount: 0,
    trustedTraderScore: 72,
    verified: false,
    badges: ["Community Member"],
    online: false
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const limit = Math.min(24, Math.max(1, Number(searchParams.get("limit") ?? "9")));
  const cursor = (searchParams.get("cursor") ?? "").trim();
  const search = (searchParams.get("search") ?? "").trim().toLowerCase();
  const category = (searchParams.get("category") ?? "").trim().toLowerCase();
  const condition = (searchParams.get("condition") ?? "").trim().toLowerCase();

  const filtered = listings
    .filter((listing) => {
      if (search) {
        const haystack = `${listing.title} ${listing.description} ${listing.tags.join(" ")}`.toLowerCase();
        if (!haystack.includes(search)) {
          return false;
        }
      }

      if (category && listing.category.toLowerCase() !== category) {
        return false;
      }

      if (condition && listing.condition.toLowerCase() !== condition) {
        return false;
      }

      return listing.availability === "available";
    })
    .sort((a, b) => {
      const byDate = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (byDate !== 0) return byDate;
      return b.id.localeCompare(a.id);
    });

  const start = cursor ? Math.max(0, filtered.findIndex((entry) => entry.id === cursor) + 1) : 0;
  const paginated = filtered.slice(start, start + limit);
  const hasMore = start + limit < filtered.length;
  const nextCursor = hasMore ? paginated[paginated.length - 1]?.id ?? null : null;

  const enriched = paginated
    .map((listing) => {
      const owner = users.find((user) => user.id === listing.ownerId) ?? buildFallbackOwner(listing.ownerId, listing.ownerName);

      return {
        ...listing,
        owner
      };
    })
    .filter(Boolean);

  return NextResponse.json({
    data: enriched,
    pagination: {
      limit,
      cursor: cursor || null,
      nextCursor,
      total: filtered.length,
      hasMore
    }
  });
}

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = createListingSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const listing = {
    id: `l${Date.now()}`,
    availability: "available" as const,
    likes: 0,
    distanceMiles: 0,
    createdAt: new Date().toISOString(),
    ...parsed.data
  };

  listings.unshift(listing);

  return NextResponse.json({ data: listing }, { status: 201 });
}