"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, ShieldCheck, Star } from "lucide-react";
import { listings, users, type Listing } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ItemActions } from "@/components/marketplace/item-actions";

const CREATED_LISTINGS_STORAGE_KEY = "msr_created_listings";

function readCreatedListings(): Listing[] {
  try {
    const raw = localStorage.getItem(CREATED_LISTINGS_STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((entry): entry is Listing => Boolean(entry && typeof entry === "object" && "id" in entry));
  } catch {
    return [];
  }
}

export function LocalListingDetails({ listingId }: { listingId: string }) {
  const [listing, setListing] = useState<Listing | null>(null);

  useEffect(() => {
    const createdListing = readCreatedListings().find((entry) => entry.id === listingId) ?? null;
    setListing(createdListing);
  }, [listingId]);

  if (!listing) {
    return (
      <main className="mx-auto max-w-4xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-black text-slate-900">Listing not found</h1>
          <p className="mt-2 text-sm text-slate-600">This listing may have been created on another device or refreshed away.</p>
          <div className="mt-4 flex gap-2">
            <Link href="/marketplace">
              <Button>Back to Marketplace</Button>
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const owner =
    users.find((entry) => entry.id === listing.ownerId) ??
    {
      id: listing.ownerId,
      name: listing.ownerName || "Community Trader",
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
  const tradeEstimate = {
    offerValue: listing.tradeValue,
    targetValue: listing.tradeValue,
    fairnessScore: 100,
    verdict: "Excellent"
  };

  return (
    <main className="mx-auto grid max-w-7xl gap-6 bg-[radial-gradient(circle_at_top,_rgba(45,110,245,0.06),_transparent_45%)] px-4 pb-20 pt-8 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
      <section className="space-y-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <Image src={listing.images[0]} alt={listing.title} fill className="object-cover" />
        </div>

        {listing.videoUrl ? (
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Listing video
            </div>
            <video controls className="h-full w-full max-h-[28rem] bg-black object-cover" src={listing.videoUrl} />
          </div>
        ) : null}

        <div className="grid grid-cols-3 gap-3">
          {listing.images.map((image) => (
            <div key={image} className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <Image src={image} alt={listing.title} fill className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{listing.category}</Badge>
            <Badge>{listing.condition}</Badge>
          </div>
          <h1 className="mt-3 text-2xl font-black text-slate-900">{listing.title}</h1>
          <p className="mt-2 text-sm text-slate-600">{listing.description}</p>
          <p className="mt-3 text-lg font-bold text-brand-700">Estimated swap value: ${listing.tradeValue}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {listing.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-5 space-y-2">
            <Link href={`/trade?target=${listing.id}`} className="block">
              <Button className="w-full">Send Trade Offer</Button>
            </Link>
            <ItemActions listingId={listing.id} />
          </div>
        </article>

        <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-700">Trader profile</h2>
          <div className="mt-3 flex items-center justify-between">
            <div>
              <p className="text-base font-bold text-slate-900">{owner.name}</p>
              <p className="text-xs text-slate-500">{owner.city}</p>
            </div>
            {owner.verified && <ShieldCheck className="h-5 w-5 text-emerald-500" />}
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
            <Star className="h-4 w-4 text-amber-500" />
            {owner.rating} ({owner.reviewCount} reviews)
          </div>
          <p className="mt-2 text-sm text-slate-600">Trusted trader score: {owner.trustedTraderScore}/100</p>
        </article>

        <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-700">AI Fair Trade Estimation</h2>
          <p className="mt-2 text-sm text-slate-600">
            Offer value: ${tradeEstimate.offerValue} • Target value: ${tradeEstimate.targetValue}
          </p>
          <p className="mt-1 text-sm font-semibold text-brand-700">
            Fairness score: {tradeEstimate.fairnessScore}% ({tradeEstimate.verdict})
          </p>
          <button className="mt-4 text-xs font-semibold text-rose-600 hover:text-rose-700">Report listing</button>
        </article>
      </section>
    </main>
  );
}