import { MarketplaceFeed } from "@/components/marketplace/marketplace-feed";

export default function MarketplacePage() {
  return (
    <main className="mx-auto max-w-7xl space-y-6 bg-[radial-gradient(circle_at_top,_rgba(183,116,48,0.16),_transparent_45%)] px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-[#d8b48f] bg-[#fff8ea] p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="inline-flex rounded-full bg-[#f3e2c3] px-3 py-1 text-xs font-semibold text-[#8a4e21]">Grand Bazaar</p>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-[#4f2d14]">Browse The Silk Road Exchange</h1>
            <p className="mt-2 max-w-2xl text-sm text-[#795333]">
              Discover treasured wares, compare fair value, and send direct barter offers across a living caravan-style
              marketplace.
            </p>
          </div>

          <div className="rounded-2xl border border-[#d8b48f] bg-[#f9edd7] px-4 py-3 text-right">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8a5a2e]">Active traders nearby</p>
            <p className="mt-1 text-xl font-black text-[#4f2d14]">1,284</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3 border-t border-[#e8d1b3] pt-4 text-sm text-[#7a5536]">
          <span>248 trending trades</span>
          <span className="text-[#ba9164]">•</span>
          <span>36 recommended matches</span>
          <span className="text-[#ba9164]">•</span>
          <span>112 nearby listings</span>
          <span className="text-[#ba9164]">•</span>
          <span>18 active bids</span>
        </div>
      </section>

      <section className="rounded-3xl border border-[#d8b48f] bg-[#fff8ea] p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#8a5f3a]">
          <span className="font-medium text-[#5a3218]">Top Picks</span>
          <span>Recently Added</span>
          <span>Trade Ready</span>
          <span>Verified Owners</span>
        </div>
      </section>

      <MarketplaceFeed />
    </main>
  );
}
