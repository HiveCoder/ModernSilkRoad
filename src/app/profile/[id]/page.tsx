import { notFound } from "next/navigation";
import { listings, offers, users } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

interface ProfilePageProps {
  params: {
    id: string;
  };
}

export default function ProfilePage({ params }: ProfilePageProps) {
  const user = users.find((entry) => entry.id === params.id);
  if (!user) return notFound();

  const tradeHistory = offers.filter((offer) => offer.fromUserId === user.id || offer.toUserId === user.id);
  const userListings = listings.filter((listing) => listing.ownerId === user.id);

  return (
    <main className="mx-auto max-w-5xl space-y-6 bg-[radial-gradient(circle_at_top,_rgba(45,110,245,0.06),_transparent_45%)] px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Trader profile</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900">{user.name}</h1>
            <p className="mt-1 text-sm text-slate-600">{user.bio}</p>
            <p className="mt-1 text-xs text-slate-500">{user.city}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-700">Trusted trader score</p>
            <p className="text-3xl font-black text-brand-700">{user.trustedTraderScore}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {user.badges.map((badge) => (
            <Badge key={badge}>{badge}</Badge>
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Rating</p>
          <p className="mt-2 text-2xl font-black text-slate-900">{user.rating}</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Trade history</p>
          <p className="mt-2 text-2xl font-black text-slate-900">{tradeHistory.length}</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Verification</p>
          <p className="mt-2 text-2xl font-black text-slate-900">{user.verified ? "Yes" : "No"}</p>
        </article>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-bold text-slate-900">Active listings</h2>
        <div className="space-y-2">
          {userListings.map((listing) => (
            <div
              key={listing.id}
              className="flex items-center justify-between rounded-2xl border border-slate-200 p-3 text-sm"
            >
              <p className="font-medium text-slate-800">{listing.title}</p>
              <span className="text-xs text-slate-500">{listing.availability}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}