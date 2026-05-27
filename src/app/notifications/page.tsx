import { notifications } from "@/lib/data";
import { formatRelativeTime } from "@/lib/utils";

export default function NotificationsPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 bg-[radial-gradient(circle_at_top,_rgba(45,110,245,0.06),_transparent_45%)] px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Updates</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900">Notifications</h1>
        <p className="mt-2 text-sm text-slate-600">Trade offers, counteroffers, accepted swaps, and chat updates.</p>
      </section>

      <section className="mt-4 space-y-3">
        {notifications.map((notification) => (
          <article
            key={notification.id}
            className={`rounded-2xl border p-4 shadow-sm transition ${
              notification.read ? "border-slate-200 bg-white" : "border-slate-300 bg-slate-50"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-slate-900">{notification.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{notification.body}</p>
              </div>
              <p className="text-xs text-slate-500">{formatRelativeTime(notification.createdAt)}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}