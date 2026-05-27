import { Listing, UserProfile } from "@/types";

export function calculateTrustedTraderScore(
  profile: UserProfile,
  completedTrades: number,
  reportCount: number
) {
  const ratingScore = profile.rating * 15;
  const volumeScore = Math.min(completedTrades * 2, 30);
  const verificationBoost = profile.verified ? 10 : 0;
  const reportPenalty = reportCount * 8;

  return Math.max(0, Math.min(100, Math.round(ratingScore + volumeScore + verificationBoost - reportPenalty)));
}

export function riskFlagsForListing(listing: Listing) {
  const flags: string[] = [];

  if (listing.description.length < 30) flags.push("Short description");
  if (listing.images.length < 1) flags.push("No listing photos");
  if (listing.tradeValue > 1000) flags.push("High value listing");

  return flags;
}