import { ChatWindow } from "@/components/chat/chat-window";

export default function ChatPage() {
  return (
    <main className="mx-auto max-w-7xl bg-[radial-gradient(circle_at_top,_rgba(45,110,245,0.06),_transparent_45%)] px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <section className="mb-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Messaging</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900">Trade Messaging</h1>
        <p className="mt-2 text-sm text-slate-600">
          Real-time negotiation chat rooms with image sharing and online indicators.
        </p>
      </section>
      <ChatWindow />
    </main>
  );
}