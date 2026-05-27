# ModernSilkRoad

ModernSilkRoad is a modern AI-powered barter marketplace where users exchange items directly without money.

Example trade:
- User A offers a Logitech gaming mouse.
- User B offers a mechanical keyboard.

The product blends:
- Marketplace simplicity (Facebook Marketplace style)
- Trust and reputation mechanics (Airbnb-like)
- Fast negotiation interaction (Tinder + Discord feel)

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL
- Supabase (Auth + backend services)
- Socket.io (real-time chat readiness)
- Framer Motion animations

## Core Features Included

- Authentication pages:
	- Email/password login
	- Google login CTA flow
- User onboarding flow
- User profiles:
	- Bio
	- Ratings and review summary
	- Trade history snapshot
	- Verification badges
	- Trusted trader score
- Item listings:
	- Multiple images
	- Title + description
	- Category + condition + tags
	- Availability status
	- Edit/delete ready API structure
- Marketplace browse:
	- Responsive card grid
	- Search + filters UI
	- Recommended and trending sections
	- Nearby listing signals
	- Infinite-scroll loading state
- Trade system:
	- Send offer
	- Counteroffer-ready actions
	- Accept/reject/cancel actions in flow
	- Multi-item offer schema support
	- Pending/completed trade dashboard state
- Messaging:
	- Real-time chat-ready architecture
	- Trade discussion rooms
	- Online/offline indicators
	- Image sharing field support
- AI features:
	- Smart item matching
	- Fair trade estimation
	- Similar item suggestions
	- Fraud/spam risk flags
- Trust and safety:
	- Verified account and trust score primitives
	- Report/block UX hooks
	- Scam prevention callouts
	- Trade completion workflow hooks
- Notifications:
	- New offers
	- Counteroffers
	- Accepted trades
	- Messages
	- Listing likes/saves
- Admin moderation panel

## Generated Pages

- /
- /marketplace
- /item/[id]
- /trade
- /chat
- /profile/[id]
- /dashboard
- /notifications
- /admin
- /auth/login
- /auth/signup
- /onboarding

## API Structure

- Auth:
	- POST /api/auth/login
	- POST /api/auth/signup
	- GET /api/auth/google
	- POST /api/auth/logout
	- GET /api/auth/session
- OAuth callback:
	- GET /auth/callback
- GET/POST /api/listings
- GET/POST /api/trades
- POST /api/match
- GET/POST /api/chat

## Database Model

Prisma schema includes:
- User
- Listing
- Offer
- OfferItem (multi-item trades)
- Review
- Notification

With enums for:
- Item condition
- Listing status
- Offer status
- Notification type

## Run Locally

1. Install Node.js 18+.
2. Install dependencies:

```bash
npm install
```

3. Configure environment:

```bash
cp .env.example .env
```

4. Generate Prisma client and run migrations:

```bash
npm run prisma:generate
npm run prisma:migrate
```

5. Seed sample data:

```bash
npm run prisma:seed
```

6. Start development server:

```bash
npm run dev
```

7. Start web + socket realtime server together:

```bash
npm run dev:all
```

## Supabase Auth Setup

1. In Supabase dashboard, enable Email and Google providers.
2. Add OAuth redirect URL:

```text
http://localhost:3000/auth/callback
```

3. Set environment values in .env:
	- NEXT_PUBLIC_SUPABASE_URL
	- NEXT_PUBLIC_SUPABASE_ANON_KEY
	- NEXT_PUBLIC_SITE_URL

Authentication is wired through API routes and persistent HTTP-only cookies:
- sb-access-token
- sb-refresh-token
- msr_session

## Marketplace Pagination + Infinite Scroll

The marketplace feed now loads data from /api/listings with server-side paging and filters:
- page
- pageSize
- search
- category
- condition

The frontend uses an IntersectionObserver sentinel to fetch additional pages automatically.

## Realtime Chat Socket Events

Socket server file:
- socket-server.js

Implemented events:
- join_trade_room
- leave_trade_room
- chat_message
- typing_start
- typing_stop
- message_read
- presence_update

Chat UI now supports:
- live incoming messages
- typing indicator
- read receipts

## Persisted Chat History (Prisma + PostgreSQL)

Chat messages and read receipts are now persisted through Prisma models:
- ChatMessage
- MessageReadReceipt

Routes:
- GET /api/chat?tradeId=...&limit=...
- POST /api/chat
- POST /api/chat/read

Socket server now forwards message and read events through API persistence endpoints before broadcast.

## Middleware Token Refresh (Supabase SSR)

Protected routes now use Supabase SSR cookie helpers in middleware to refresh auth tokens and validate user sessions.

Protected route families:
- /dashboard/*
- /trade/*
- /chat/*
- /notifications/*
- /admin/*

## Cursor Pagination + Saved Filter URLs

Marketplace feed now uses cursor-based API pagination and URL-saved filter state.

Listings API query params:
- limit
- cursor
- search
- category
- condition

UI behavior:
- Apply Filters updates URL query params.
- Infinite scroll loads via nextCursor.
- Shared URL restores the same browse filter context.

## Architecture Notes

- `src/app/*`: App Router pages and API routes
- `src/components/*`: Reusable UI and feature components
- `src/lib/*`: Data, AI logic, trust scoring, socket and Supabase clients
- `prisma/*`: PostgreSQL schema and seed

## Product Direction

This scaffold is designed to feel like a launch-ready startup product:
- Premium SaaS visual design
- Mobile-first responsive behavior
- Smooth page/component animations
- Dark-mode capable token setup
- Clear trust and safety UX integration points