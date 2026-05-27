import Link from "next/link";
import { ArrowRightLeft } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { listings, offers } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const pendingOffers = offers.filter((offer) => offer.status === "pending").length;
  const availableListings = listings.filter((listing) => listing.availability === "available").length;

  return (
    <main className="mx-auto max-w-7xl space-y-6 bg-[radial-gradient(circle_at_top,_rgba(45,110,245,0.06),_transparent_45%)] px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Dashboard</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900">User Dashboard</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Manage listings, offers, chat activity, and trust signals from one clean workspace.
            </p>
        </div>

          <Link href="/listings/new">
            <Button>+ Create Listing</Button>
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Pending Trades" value={String(pendingOffers)} hint="Need response" />
        <StatCard label="Active Listings" value={String(availableListings)} hint="Open for exchange" />
        <StatCard label="Unread Messages" value="12" hint="Across 4 trade chats" />
        <StatCard label="Trust Score" value="93" hint="Top 8% of traders" />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Pending / Completed Trades</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 p-3">
              <p>Superlight ↔ Keychron K8</p>
              <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-700">Pending</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 p-3">
              <p>AirPods Pro ↔ Kindle Paperwhite</p>
              <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700">Completed</span>
            </div>
          </div>
        </article>

        <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Trust & Safety</h2>
          <div className="mt-3 space-y-2 text-sm text-slate-600">
            <p>Account verified with email + Google OAuth.</p>
            <p>No unresolved reports in the last 90 days.</p>
            <p>Fraud detector flagged 0 suspicious offers this week.</p>
          </div>
        </article>
      </section>
    </main>
  );
}