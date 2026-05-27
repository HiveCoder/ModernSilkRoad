"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Sparkles } from "lucide-react";
import { ItemCard, ItemCardSkeleton } from "@/components/marketplace/item-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { users, type Listing, type UserProfile } from "@/lib/data";

type ListingWithOwner = Listing & { owner: UserProfile };

interface ListingsResponse {
  data: ListingWithOwner[];
  pagination: {
    limit: number;
    cursor: string | null;
    nextCursor: string | null;
    total: number;
    hasMore: boolean;
  };
}

const categoryOptions = [
  { value: "", label: "All categories" },
  { value: "Electronics", label: "Electronics" },
  { value: "Gaming", label: "Gaming" },
  { value: "Furniture", label: "Furniture" },
  { value: "Fashion", label: "Fashion" },
  { value: "Books", label: "Books" },
  { value: "Accessories", label: "Accessories" }
] as const;

const conditions = ["", "like-new", "good", "fair", "well-used", "new"];
const SAVED_LISTINGS_STORAGE_KEY = "msr_saved_listing_ids";
const LIKED_LISTINGS_STORAGE_KEY = "msr_liked_listing_ids";
const CURRENT_USER_ID = "u1";
const CREATED_LISTINGS_STORAGE_KEY = "msr_created_listings";

export function MarketplaceFeed() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialSearch = searchParams.get("search") ?? "";
  const initialCategory = searchParams.get("category") ?? "";
  const initialCondition = searchParams.get("condition") ?? "";

  const [items, setItems] = useState<ListingWithOwner[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState(initialSearch);
  const [categoryInput, setCategoryInput] = useState(initialCategory);
  const [conditionInput, setConditionInput] = useState(initialCondition);
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [condition, setCondition] = useState(initialCondition);
  const [savedListingIds, setSavedListingIds] = useState<string[]>([]);
  const [likedListingIds, setLikedListingIds] = useState<string[]>([]);
  const [activeGroup, setActiveGroup] = useState<"home" | "saved" | "liked" | "buying" | "selling">("home");

  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const loadingMoreRef = useRef(false);
  const refreshingRef = useRef(false);

  const queryKey = useMemo(() => `${search}|${category}|${condition}`, [search, category, condition]);

  function matchesCurrentFilters(listing: Listing) {
    const searchText = search.trim().toLowerCase();
    const categoryText = category.trim().toLowerCase();
    const conditionText = condition.trim().toLowerCase();

    if (searchText) {
      const haystack = `${listing.title} ${listing.description} ${listing.tags.join(" ")} ${listing.location}`.toLowerCase();
      if (!haystack.includes(searchText)) return false;
    }

    if (categoryText && listing.category.toLowerCase() !== categoryText) return false;
    if (conditionText && listing.condition.toLowerCase() !== conditionText) return false;

    return listing.availability === "available";
  }

  const visibleItems = useMemo(() => {
    if (activeGroup === "saved") {
      return items.filter((listing) => savedListingIds.includes(listing.id));
    }

    if (activeGroup === "liked") {
      return items.filter((listing) => likedListingIds.includes(listing.id));
    }

    if (activeGroup === "buying") {
      return items.filter((listing) => listing.owner.id !== CURRENT_USER_ID);
    }

    if (activeGroup === "selling") {
      return items.filter((listing) => listing.owner.id === CURRENT_USER_ID);
    }

    return items;
  }, [activeGroup, items, likedListingIds, savedListingIds]);

  const fetchListings = useCallback(
    async ({ append = false, cursorValue }: { append?: boolean; cursorValue?: string | null } = {}) => {
      if (append && loadingMoreRef.current) return;
      if (!append && refreshingRef.current) return;

      if (append) {
        loadingMoreRef.current = true;
        setLoadingMore(true);
      } else {
        refreshingRef.current = true;
        setRefreshing(true);
      }

      try {
        const params = new URLSearchParams({
          limit: "9"
        });

        if (append && cursorValue) params.set("cursor", cursorValue);

        if (search) params.set("search", search);
        if (category) params.set("category", category);
        if (condition) params.set("condition", condition);

        const response = await fetch(`/api/listings?${params.toString()}`);
        const payload = (await response.json()) as ListingsResponse;

        const createdListings = (() => {
          try {
            const raw = localStorage.getItem(CREATED_LISTINGS_STORAGE_KEY);
            if (!raw) return [] as ListingWithOwner[];

            const parsed = JSON.parse(raw) as unknown;
            if (!Array.isArray(parsed)) return [] as ListingWithOwner[];

            return parsed
              .filter((entry): entry is Listing => Boolean(entry && typeof entry === "object" && "id" in entry))
              .filter(matchesCurrentFilters)
              .map((listing) => ({
                ...listing,
                owner:
                  users.find((user) => user.id === listing.ownerId) ??
                  {
                    id: listing.ownerId,
                    name: listing.ownerName || "Community Trader",
                    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
                    bio: "Community member listing items on ModernSilkRoad.",
                    city: "Local Area",
                    rating: 4.5,
                    reviewCount: 0,
                    trustedTraderScore: 72,
                    verified: false,
                    badges: ["Community Member"],
                    online: false
                  }
              }));
          } catch {
            return [] as ListingWithOwner[];
          }
        })();

        const merged = new Map<string, ListingWithOwner>();
        [...createdListings, ...payload.data].forEach((listing) => {
          merged.set(listing.id, listing);
        });

        setItems((previous) => {
          if (!append) {
            return Array.from(merged.values());
          }

          const next = new Map(previous.map((entry) => [entry.id, entry] as const));
          payload.data.forEach((listing) => {
            next.set(listing.id, listing);
          });
          return Array.from(next.values());
        });
        setCursor(payload.pagination.nextCursor);
        setHasMore(payload.pagination.hasMore);
      } finally {
        if (append) {
          loadingMoreRef.current = false;
          setLoadingMore(false);
        } else {
          refreshingRef.current = false;
          setRefreshing(false);
        }
      }
    },
    [category, condition, search]
  );

  useEffect(() => {
    setSearchText(initialSearch);
    setCategoryInput(initialCategory);
    setConditionInput(initialCondition);
    setSearch(initialSearch);
    setCategory(initialCategory);
    setCondition(initialCondition);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSearch, initialCategory, initialCondition]);

  useEffect(() => {
    setCursor(null);
    setHasMore(true);
    void fetchListings({ append: false });
  }, [fetchListings, queryKey]);

  useEffect(() => {
    try {
      const rawSaved = localStorage.getItem(SAVED_LISTINGS_STORAGE_KEY);
      const rawLiked = localStorage.getItem(LIKED_LISTINGS_STORAGE_KEY);

      if (rawSaved) {
        const parsedSaved = JSON.parse(rawSaved) as unknown;
        if (Array.isArray(parsedSaved)) {
          setSavedListingIds(parsedSaved.filter((entry): entry is string => typeof entry === "string"));
        }
      }

      if (rawLiked) {
        const parsedLiked = JSON.parse(rawLiked) as unknown;
        if (Array.isArray(parsedLiked)) {
          setLikedListingIds(parsedLiked.filter((entry): entry is string => typeof entry === "string"));
        }
      }
    } catch {
      setSavedListingIds([]);
      setLikedListingIds([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(SAVED_LISTINGS_STORAGE_KEY, JSON.stringify(savedListingIds));
  }, [savedListingIds]);

  useEffect(() => {
    localStorage.setItem(LIKED_LISTINGS_STORAGE_KEY, JSON.stringify(likedListingIds));
  }, [likedListingIds]);

  useEffect(() => {
    const target = sentinelRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting && hasMore && !loadingMoreRef.current && !refreshingRef.current && cursor) {
          void fetchListings({ append: true, cursorValue: cursor });
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [cursor, fetchListings, hasMore]);

  function applyFilters() {
    const nextSearch = searchText.trim();
    const params = new URLSearchParams(searchParams.toString());

    if (nextSearch) params.set("search", nextSearch);
    else params.delete("search");

    if (categoryInput) params.set("category", categoryInput);
    else params.delete("category");

    if (conditionInput) params.set("condition", conditionInput);
    else params.delete("condition");

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    setActiveGroup("home");
  }

  function toggleSavedListing(listingId: string) {
    setSavedListingIds((previous) =>
      previous.includes(listingId) ? previous.filter((entry) => entry !== listingId) : [...previous, listingId]
    );
  }

  function toggleLikedListing(listingId: string) {
    setLikedListingIds((previous) =>
      previous.includes(listingId) ? previous.filter((entry) => entry !== listingId) : [...previous, listingId]
    );
  }

  return (
    <section className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="h-fit space-y-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-24">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-700">Browse</h2>
          <p className="mt-1 text-xs text-slate-500">Explore listings by category and condition.</p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase text-slate-500">Quick access</p>
          <div className="space-y-1">
            <button
              type="button"
              className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                activeGroup === "home" ? "bg-slate-100 font-medium text-slate-700" : "text-slate-700 hover:bg-slate-100"
              }`}
              onClick={() => setActiveGroup("home")}
            >
              Home Feed
            </button>
            <button
              type="button"
              className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                activeGroup === "saved" ? "bg-slate-100 font-medium text-slate-700" : "text-slate-700 hover:bg-slate-100"
              }`}
              onClick={() => setActiveGroup("saved")}
            >
              Saved ({savedListingIds.length})
            </button>
            <button
              type="button"
              className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                activeGroup === "liked" ? "bg-slate-100 font-medium text-slate-700" : "text-slate-700 hover:bg-slate-100"
              }`}
              onClick={() => setActiveGroup("liked")}
            >
              Liked ({likedListingIds.length})
            </button>
            <button
              type="button"
              className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                activeGroup === "buying" ? "bg-slate-100 font-medium text-slate-700" : "text-slate-700 hover:bg-slate-100"
              }`}
              onClick={() => setActiveGroup("buying")}
            >
              Buying
            </button>
            <button
              type="button"
              className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                activeGroup === "selling" ? "bg-slate-100 font-medium text-slate-700" : "text-slate-700 hover:bg-slate-100"
              }`}
              onClick={() => setActiveGroup("selling")}
            >
              Selling
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase text-slate-500">Categories</p>
          <div className="space-y-1">
            {categoryOptions.map((entry) => {
              const isActive = categoryInput === entry.value;

              return (
                <button
                  key={entry.value || "all"}
                  type="button"
                  className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                    isActive ? "bg-brand-50 font-semibold text-brand-700" : "text-slate-700 hover:bg-slate-100"
                  }`}
                  onClick={() => setCategoryInput(entry.value)}
                >
                  {entry.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase text-slate-500">Condition</p>
          <div className="space-y-1">
            {conditions.map((value) => {
              const conditionIsActive = conditionInput === value;

              return (
                <button
                  key={value || "any"}
                  type="button"
                  className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                    conditionIsActive ? "bg-brand-50 font-semibold text-brand-700" : "text-slate-700 hover:bg-slate-100"
                  }`}
                  onClick={() => setConditionInput(value)}
                >
                  {value || "Any condition"}
                </button>
              );
            })}
          </div>
        </div>

        <Button className="w-full" onClick={applyFilters}>
          Apply Selections
        </Button>
      </aside>

      <div className="space-y-4">
        <section className="space-y-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-700">Filters</h2>
            <p className="text-xs text-slate-500">{visibleItems.length} result(s)</p>
          </div>

          <div className="grid gap-3 md:grid-cols-[1.2fr_1fr_1fr_auto]">
            <Input
              placeholder="Search by item, tag, or location"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  applyFilters();
                }
              }}
            />
            <select
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700"
              value={categoryInput}
              onChange={(event) => setCategoryInput(event.target.value)}
            >
              {categoryOptions.map((entry) => (
                <option key={entry.value || "all"} value={entry.value}>
                  {entry.label}
                </option>
              ))}
            </select>
            <select
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700"
              value={conditionInput}
              onChange={(event) => setConditionInput(event.target.value)}
            >
              {conditions.map((value) => (
                <option key={value || "any"} value={value}>
                  {value || "Any condition"}
                </option>
              ))}
            </select>
            <Button onClick={applyFilters}>Apply</Button>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {refreshing && items.length === 0
            ? ["initial-a", "initial-b", "initial-c", "initial-d", "initial-e", "initial-f"].map((key) => (
                <ItemCardSkeleton key={key} />
              ))
            : null}

          {visibleItems.map((listing) => (
            <ItemCard
              key={listing.id}
              listing={listing}
              owner={listing.owner}
              liked={likedListingIds.includes(listing.id)}
              saved={savedListingIds.includes(listing.id)}
              onToggleLike={toggleLikedListing}
              onToggleSave={toggleSavedListing}
            />
          ))}
        </section>

        <div ref={sentinelRef} />

        {loadingMore ? (
          <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-semibold text-slate-700">Loading more listings...</h2>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <ItemCardSkeleton />
              <ItemCardSkeleton />
              <ItemCardSkeleton />
            </div>
          </section>
        ) : null}

        {!hasMore && items.length > 0 ? (
          <p className="py-2 text-center text-sm text-slate-500">You reached the end of the marketplace results.</p>
        ) : null}

        {!refreshing && !loadingMore && visibleItems.length === 0 ? (
          <p className="py-2 text-center text-sm text-slate-500">No listings match this view yet.</p>
        ) : null}
      </div>
    </section>
  );
}