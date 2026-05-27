"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, ShieldCheck } from "lucide-react";
import { Listing, UserProfile } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface ItemCardProps {
  listing: Listing;
  owner: UserProfile;
  liked?: boolean;
  saved?: boolean;
  onToggleLike?: (listingId: string) => void;
  onToggleSave?: (listingId: string) => void;
}

export function ItemCard({
  listing,
  owner,
  liked = false,
  saved = false,
  onToggleLike,
  onToggleSave
}: ItemCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-soft">
      <Link href={`/item/${listing.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
          <Image
            src={listing.images[0]}
            alt={listing.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 rounded-full bg-slate-900/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
            {listing.condition}
          </div>
        </div>
      </Link>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="line-clamp-1 text-base font-bold text-slate-900">{listing.title}</h3>
            <p className="mt-0.5 text-xs text-slate-500">{listing.category}</p>
          </div>
          <Badge className="bg-brand-50 text-brand-700">${listing.tradeValue}</Badge>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5" />
          {listing.location} • {listing.distanceMiles} miles
        </div>

        <div className="flex items-center justify-between border-y border-slate-100 py-3">
          <div className="flex items-center gap-2 text-xs">
            <Image
              src={owner.avatar}
              alt={owner.name}
              width={24}
              height={24}
              className="h-6 w-6 rounded-full object-cover"
            />
            <span className="font-medium text-slate-700">{owner.name}</span>
            {owner.verified && <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />}
          </div>
          <p className="text-xs text-slate-500">{listing.likes} likes</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Link href={`/item/${listing.id}`}>
            <Button variant="secondary" className="w-full">View details</Button>
          </Link>
          <Link href={`/trade?target=${listing.id}`}>
            <Button className="w-full">Trade now</Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant={liked ? "primary" : "secondary"}
            className="w-full"
            onClick={() => onToggleLike?.(listing.id)}
          >
            {liked ? "Liked" : "Like"}
          </Button>
          <Button
            type="button"
            variant={saved ? "primary" : "secondary"}
            className="w-full"
            onClick={() => onToggleSave?.(listing.id)}
          >
            {saved ? "Saved" : "Save"}
          </Button>
        </div>
      </div>
    </article>
  );
}

export function ItemCardSkeleton() {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Skeleton className="h-full w-full" />
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="w-full space-y-1.5">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/3" />
          </div>
          <Skeleton className="h-6 w-14 rounded-full" />
        </div>

        <Skeleton className="h-3 w-2/3" />

        <div className="flex items-center justify-between border-y border-slate-100 py-3">
          <div className="flex items-center gap-2">
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-3 w-24" />
          </div>
          <Skeleton className="h-3 w-14" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Skeleton className="h-11 rounded-xl" />
          <Skeleton className="h-11 rounded-xl" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Skeleton className="h-11 rounded-xl" />
          <Skeleton className="h-11 rounded-xl" />
        </div>
      </div>
    </article>
  );
}