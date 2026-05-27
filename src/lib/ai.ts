import { Listing, TradeOffer } from "@/types";

export function estimateFairTrade(offeredItems: Listing[], targetItem: Listing) {
  const offerValue = offeredItems.reduce((sum, item) => sum + item.tradeValue, 0);
  const gap = Math.abs(targetItem.tradeValue - offerValue);
  const score = Math.max(0, 100 - Math.round((gap / Math.max(targetItem.tradeValue, 1)) * 100));

  return {
    offerValue,
    targetValue: targetItem.tradeValue,
    fairnessScore: score,
    verdict: score > 85 ? "Excellent" : score > 65 ? "Fair" : "Needs adjustment"
  };
}

export function suggestTradeItems(catalog: Listing[], sourceListing: Listing) {
  const tags = new Set(sourceListing.wantedTags.map((tag) => tag.toLowerCase()));

  return catalog
    .filter((item) => item.id !== sourceListing.id && item.availability === "available")
    .map((item) => {
      const matchingTags = item.tags.filter((tag) => tags.has(tag.toLowerCase())).length;
      const valueDelta = Math.abs(sourceListing.tradeValue - item.tradeValue);
      const compatibility = Math.max(0, 100 - valueDelta) + matchingTags * 10;

      return { item, compatibility };
    })
    .sort((a, b) => b.compatibility - a.compatibility)
    .slice(0, 5);
}

export function detectPotentialFraud(offer: TradeOffer, offeredItems: Listing[], targetItem: Listing) {
  const flags: string[] = [];
  const estimate = estimateFairTrade(offeredItems, targetItem);

  if (estimate.fairnessScore < 45) flags.push("Very unbalanced offer value");
  if (offer.message.toLowerCase().includes("rush") || offer.message.toLowerCase().includes("urgent")) {
    flags.push("Pressure language detected");
  }

  return {
    flags,
    isSuspicious: flags.length >= 2
  };
}