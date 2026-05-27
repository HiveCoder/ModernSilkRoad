export type ListingCondition = "new" | "like-new" | "good" | "fair" | "well-used";

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  city: string;
  rating: number;
  reviewCount: number;
  trustedTraderScore: number;
  verified: boolean;
  badges: string[];
  online?: boolean;
}

export interface Listing {
  id: string;
  ownerId: string;
  ownerName?: string;
  title: string;
  description: string;
  category: string;
  condition: ListingCondition;
  tags: string[];
  images: string[];
  location: string;
  distanceMiles: number;
  likes: number;
  availability: "available" | "reserved" | "traded";
  tradeValue: number;
  videoUrl?: string;
  wantedTags: string[];
  createdAt: string;
}

export interface TradeOffer {
  id: string;
  fromUserId: string;
  toUserId: string;
  targetListingId: string;
  offeredListingIds: string[];
  status: "pending" | "countered" | "accepted" | "rejected" | "cancelled";
  fairTradeScore: number;
  message: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  tradeId: string;
  senderId: string;
  body: string;
  imageUrl?: string;
  sentAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  type: "trade_offer" | "counteroffer" | "trade_accepted" | "new_message" | "listing_liked";
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
}