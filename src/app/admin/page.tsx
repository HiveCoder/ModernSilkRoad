"use client";

import { useMemo, useState } from "react";
import { ShieldAlert, UserX, Flag } from "lucide-react";
import { listings, users } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function AdminModerationPage() {
  const initialQueue = useMemo(() => listings.slice(0, 3).map((listing) => listing.id), []);
  const [queue, setQueue] = useState(initialQueue);
  const [reviewedIds, setReviewedIds] = useState<string[]>([]);

  function markReviewed(listingId: string) {
    setReviewedIds((previous) => (previous.includes(listingId) ? previous : [...previous, listingId]));
  }

  function removeListing(listingId: string) {
    setQueue((previous) => previous.filter((entry) => entry !== listingId));
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 bg-[radial-gradient(circle_at_top,_rgba(45,110,245,0.06),_transparent_45%)] px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Moderation</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900">Admin Moderation Panel</h1>
        <p className="mt-2 text-sm text-slate-600">
          Review reports, detect spam, suspend users, and maintain marketplace trust.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <ShieldAlert className="mb-2 h-4 w-4 text-rose-600" />
          <p className="text-xs text-slate-500">Open Reports</p>
          <p className="text-2xl font-black text-slate-900">7</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <Flag className="mb-2 h-4 w-4 text-amber-600" />
          <p className="text-xs text-slate-500">Flagged Listings</p>
          <p className="text-2xl font-black text-slate-900">3</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <UserX className="mb-2 h-4 w-4 text-slate-700" />
          <p className="text-xs text-slate-500">Suspended Accounts</p>
          <p className="text-2xl font-black text-slate-900">2</p>
        </article>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">Flagged content queue</h2>
        <div className="mt-4 space-y-2 text-sm text-slate-700">
          {queue.map((listingId) => {
            const listing = listings.find((entry) => entry.id === listingId);
            const owner = users.find((user) => user.id === listing.ownerId);
            if (!listing) return null;

            return (
              <div key={listing.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 p-3">
                <div>
                  <p className="font-semibold">{listing.title}</p>
                  <p className="text-xs text-slate-500">
                    Owner: {owner?.name ?? "Unknown"} {reviewedIds.includes(listing.id) ? "• Reviewed" : ""}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="secondary" onClick={() => markReviewed(listing.id)}>
                    Review
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => removeListing(listing.id)}>
                    Remove
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}