import { AppNotification, ChatMessage, Listing, TradeOffer, UserProfile } from "@/types";

export const users: UserProfile[] = [
  {
    id: "u1",
    name: "Alice Nguyen",
    avatar: "https://images.unsplash.com/photo-1546961329-78bef0414d7c?w=300",
    bio: "PC gamer, gear collector, and fair-trade advocate.",
    city: "Austin",
    rating: 4.9,
    reviewCount: 87,
    trustedTraderScore: 93,
    verified: true,
    badges: ["Verified", "Fast Responder", "Top Trader"],
    online: true
  },
  {
    id: "u2",
    name: "Bob Carter",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
    bio: "Keyboard enthusiast and weekend streamer.",
    city: "Dallas",
    rating: 4.8,
    reviewCount: 64,
    trustedTraderScore: 88,
    verified: true,
    badges: ["Verified", "Reliable Trader"],
    online: false
  },
  {
    id: "u3",
    name: "Maya Stone",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300",
    bio: "Student furnishing an apartment with sustainable swaps.",
    city: "Houston",
    rating: 4.7,
    reviewCount: 29,
    trustedTraderScore: 82,
    verified: false,
    badges: ["Community Helper"],
    online: true
  }
];

export const listings: Listing[] = [
  {
    id: "l1",
    ownerId: "u1",
    title: "Logitech G Pro X Superlight",
    description: "Excellent condition gaming mouse, includes extra skates and original box.",
    category: "Gaming",
    condition: "good",
    tags: ["mouse", "wireless", "fps", "logitech"],
    images: [
      "https://images.unsplash.com/photo-1613141412501-9012977f1969?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1563297007-0686b7003af7?auto=format&fit=crop&w=1400&q=80"
    ],
    location: "Austin, TX",
    distanceMiles: 3,
    likes: 144,
    availability: "available",
    tradeValue: 115,
    wantedTags: ["keyboard", "mechanical", "switches"],
    createdAt: "2026-05-22T09:00:00Z"
  },
  {
    id: "l2",
    ownerId: "u2",
    title: "Keychron K8 RGB Mechanical Keyboard",
    description: "Hot-swappable, tactile switches, with original cable and keycaps.",
    category: "Gaming",
    condition: "like-new",
    tags: ["keyboard", "mechanical", "rgb", "keychron"],
    images: [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=1400&q=80"
    ],
    location: "Dallas, TX",
    distanceMiles: 7,
    likes: 121,
    availability: "available",
    tradeValue: 110,
    wantedTags: ["mouse", "audio"],
    createdAt: "2026-05-21T11:00:00Z"
  },
  {
    id: "l3",
    ownerId: "u3",
    title: "Mid-century Coffee Table",
    description: "Solid wood coffee table in great condition, perfect for small apartments.",
    category: "Furniture",
    condition: "good",
    tags: ["table", "living-room", "wood"],
    images: [
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80"
    ],
    location: "Houston, TX",
    distanceMiles: 2,
    likes: 67,
    availability: "available",
    tradeValue: 150,
    wantedTags: ["chair", "lamp", "decor"],
    createdAt: "2026-05-24T14:00:00Z"
  },
  {
    id: "l4",
    ownerId: "u2",
    title: "Nintendo Switch Lite",
    description: "Coral edition with carrying case, lightly used.",
    category: "Electronics",
    condition: "good",
    tags: ["nintendo", "console", "portable"],
    images: [
      "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=1400&q=80"
    ],
    location: "Dallas, TX",
    distanceMiles: 8,
    likes: 190,
    availability: "reserved",
    tradeValue: 180,
    wantedTags: ["headphones", "tablet"],
    createdAt: "2026-05-20T08:20:00Z"
  },
  {
    id: "l5",
    ownerId: "u1",
    title: "Sony WH-1000XM4 Headphones",
    description: "Noise cancelling headphones with case and two spare cables.",
    category: "Electronics",
    condition: "like-new",
    tags: ["audio", "headphones", "sony", "bluetooth"],
    images: [
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1400&q=80"
    ],
    location: "Austin, TX",
    distanceMiles: 5,
    likes: 211,
    availability: "available",
    tradeValue: 220,
    wantedTags: ["camera", "keyboard"],
    createdAt: "2026-05-23T10:45:00Z"
  }
];

export const offers: TradeOffer[] = [
  {
    id: "o1",
    fromUserId: "u1",
    toUserId: "u2",
    targetListingId: "l2",
    offeredListingIds: ["l1"],
    status: "pending",
    fairTradeScore: 96,
    message: "Would you swap your Keychron K8 for my Superlight?",
    createdAt: "2026-05-24T18:05:00Z"
  }
];

export const messages: ChatMessage[] = [
  {
    id: "m1",
    tradeId: "o1",
    senderId: "u1",
    body: "Hey Bob, I can include extra skates and grip tape.",
    sentAt: "2026-05-24T18:06:00Z"
  },
  {
    id: "m2",
    tradeId: "o1",
    senderId: "u2",
    body: "Nice. Can you share a close-up pic of the switches?",
    sentAt: "2026-05-24T18:08:00Z"
  }
];

export const notifications: AppNotification[] = [
  {
    id: "n1",
    userId: "u2",
    type: "trade_offer",
    title: "New trade offer",
    body: "Alice offered Logitech G Pro X Superlight for your Keychron K8.",
    createdAt: "2026-05-24T18:05:00Z",
    read: false
  },
  {
    id: "n2",
    userId: "u1",
    type: "new_message",
    title: "New message",
    body: "Bob: Can you share a close-up pic of the switches?",
    createdAt: "2026-05-24T18:08:00Z",
    read: false
  }
];

export const categories = [
  "Electronics",
  "Gaming",
  "Furniture",
  "Fashion",
  "Books",
  "Accessories"
];