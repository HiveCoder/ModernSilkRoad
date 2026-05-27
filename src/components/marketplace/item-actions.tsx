"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const SAVED_LISTINGS_STORAGE_KEY = "msr_saved_listing_ids";
const REPORTED_LISTINGS_STORAGE_KEY = "msr_reported_listing_ids";

function readStoredIds(key: string) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [] as string[];

    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [] as string[];

    return parsed.filter((entry): entry is string => typeof entry === "string");
  } catch {
    return [] as string[];
  }
}

function writeStoredIds(key: string, ids: string[]) {
  localStorage.setItem(key, JSON.stringify(ids));
}

export function ItemActions({ listingId }: { listingId: string }) {
  const [saved, setSaved] = useState(false);
  const [reported, setReported] = useState(false);

  useEffect(() => {
    const savedIds = readStoredIds(SAVED_LISTINGS_STORAGE_KEY);
    const reportedIds = readStoredIds(REPORTED_LISTINGS_STORAGE_KEY);

    setSaved(savedIds.includes(listingId));
    setReported(reportedIds.includes(listingId));
  }, [listingId]);

  function toggleSave() {
    const nextSavedIds = readStoredIds(SAVED_LISTINGS_STORAGE_KEY);
    const nextIds = nextSavedIds.includes(listingId)
      ? nextSavedIds.filter((id) => id !== listingId)
      : [...nextSavedIds, listingId];

    writeStoredIds(SAVED_LISTINGS_STORAGE_KEY, nextIds);
    setSaved(nextIds.includes(listingId));
  }

  function reportListing() {
    const nextReportedIds = readStoredIds(REPORTED_LISTINGS_STORAGE_KEY);
    if (!nextReportedIds.includes(listingId)) {
      nextReportedIds.push(listingId);
      writeStoredIds(REPORTED_LISTINGS_STORAGE_KEY, nextReportedIds);
    }

    setReported(true);
  }

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      <Button variant="secondary" className="w-full" onClick={toggleSave}>
        {saved ? "Saved Item" : "Save Item"}
      </Button>
      <Button type="button" variant="ghost" onClick={reportListing} className="text-rose-600 hover:text-rose-700">
        {reported ? "Reported" : "Report listing"}
      </Button>
    </div>
  );
}