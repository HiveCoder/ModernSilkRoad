"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRightLeft } from "lucide-react";
import { listings } from "@/lib/data";
import { estimateFairTrade } from "@/lib/ai";
import { Button } from "@/components/ui/button";

const CURRENT_USER_ID = "u1";

function toErrorMessage(error: unknown) {
  if (typeof error === "string") return error;

  if (error && typeof error === "object") {
    const maybeFlattened = error as {
      formErrors?: string[];
      fieldErrors?: Record<string, string[] | undefined>;
    };

    if (Array.isArray(maybeFlattened.formErrors) && maybeFlattened.formErrors.length > 0) {
      return maybeFlattened.formErrors[0] ?? "Unable to submit trade offer.";
    }

    if (maybeFlattened.fieldErrors && typeof maybeFlattened.fieldErrors === "object") {
      for (const value of Object.values(maybeFlattened.fieldErrors)) {
        if (Array.isArray(value) && value.length > 0 && value[0]) {
          return value[0];
        }
      }
    }
  }

  return "Unable to submit trade offer.";
}

export default function TradeOfferPage() {
  const searchParams = useSearchParams();

  const myListings = useMemo(
    () => listings.filter((listing) => listing.ownerId === CURRENT_USER_ID && listing.availability === "available"),
    []
  );

  const availableTargets = useMemo(
    () => listings.filter((listing) => listing.ownerId !== CURRENT_USER_ID && listing.availability === "available"),
    []
  );

  const targetFromQuery = searchParams.get("target");
  const initialTargetId =
    targetFromQuery && availableTargets.some((listing) => listing.id === targetFromQuery)
      ? targetFromQuery
      : (availableTargets[0]?.id ?? "");

  const [selectedTargetId, setSelectedTargetId] = useState(initialTargetId);
  const [selectedOfferedIds, setSelectedOfferedIds] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const target = useMemo(
    () => availableTargets.find((listing) => listing.id === selectedTargetId) ?? null,
    [availableTargets, selectedTargetId]
  );

  const offeredItems = useMemo(
    () => myListings.filter((listing) => selectedOfferedIds.includes(listing.id)),
    [myListings, selectedOfferedIds]
  );

  const score = target && offeredItems.length > 0 ? estimateFairTrade(offeredItems, target) : null;
  const offeredValue = offeredItems.reduce((sum, item) => sum + item.tradeValue, 0);
  const targetValue = target?.tradeValue ?? 0;
  const valueGap = Math.abs(targetValue - offeredValue);
  const fairnessTone = score
    ? score.fairnessScore >= 85
      ? "text-emerald-700"
      : score.fairnessScore >= 65
        ? "text-amber-700"
        : "text-rose-700"
    : "text-slate-600";

  function toggleOfferedItem(id: string) {
    setSelectedOfferedIds((previous) =>
      previous.includes(id) ? previous.filter((entry) => entry !== id) : [...previous, id]
    );
    setSuccessMessage("");
    setError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccessMessage("");

    if (!target) {
      setError("Please choose the item you want to trade for.");
      return;
    }

    if (selectedOfferedIds.length === 0) {
      setError("Please select at least one of your enlisted items to offer.");
      return;
    }

    if (!message.trim()) {
      setError("Please add a short message for your trade offer.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/trades", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fromUserId: CURRENT_USER_ID,
          toUserId: target.ownerId,
          targetListingId: target.id,
          offeredListingIds: selectedOfferedIds,
          message: message.trim()
        })
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(toErrorMessage(payload.error));
        return;
      }

      setSuccessMessage(`Trade offer submitted successfully (Offer ID: ${payload.data.id}).`);
      setMessage("");
    } catch {
      setError("Unexpected error occurred while submitting your trade offer.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className="mx-auto max-w-6xl space-y-6 bg-[radial-gradient(circle_at_top,_rgba(45,110,245,0.08),_transparent_45%)] px-4 pb-20 pt-8 sm:px-6 lg:px-8"
      onSubmit={handleSubmit}
    >
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900">Build a Professional Trade Offer</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Pick the item you want, select one or more of your enlisted items, and submit a polished trade request.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Trade snapshot</p>
            <p className="mt-1 text-sm font-semibold text-slate-800">Offered items: {offeredItems.length}</p>
            <p className="text-sm text-slate-600">Offer value: ${offeredValue}</p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">Choose item you want to trade for</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {availableTargets.map((listing, index) => {
            const isSelected = listing.id === selectedTargetId;

            return (
              <article
                key={listing.id}
                className={`overflow-hidden rounded-2xl border transition ${
                  isSelected ? "border-brand-500 bg-brand-50" : "border-slate-200 bg-white"
                }`}
              >
                <div className="relative aspect-[16/10] w-full bg-slate-100">
                  <Image
                    src={listing.images[0]}
                    alt={listing.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    priority={index === 0}
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm font-semibold text-slate-900">{listing.title}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                      {listing.category}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                      {listing.condition}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600">Value: ${listing.tradeValue}</p>
                  <p className="mt-1 text-xs text-slate-500">{listing.location}</p>
                </div>
                <Button
                  type="button"
                  className="mx-4 mb-4 w-[calc(100%-2rem)]"
                  variant={isSelected ? "primary" : "secondary"}
                  onClick={() => {
                    setSelectedTargetId(listing.id);
                    setSuccessMessage("");
                    setError("");
                  }}
                >
                  {isSelected ? "Selected" : "Select item"}
                </Button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900">Your enlisted items</h3>
        <p className="mt-1 text-sm text-slate-600">Choose one or more items to include in your offer.</p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {myListings.map((listing, index) => {
            const isSelected = selectedOfferedIds.includes(listing.id);

            return (
              <article
                key={listing.id}
                className={`overflow-hidden rounded-2xl border transition ${
                  isSelected ? "border-brand-500 bg-brand-50" : "border-slate-200 bg-white"
                }`}
              >
                <div className="relative aspect-[16/10] w-full bg-slate-100">
                  <Image
                    src={listing.images[0]}
                    alt={listing.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    priority={index === 0}
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm font-semibold text-slate-900">{listing.title}</p>
                  <p className="mt-1 text-xs text-slate-600">Value: ${listing.tradeValue}</p>
                  <p className="mt-1 text-xs text-slate-500">{listing.location}</p>
                </div>
                <Button
                  type="button"
                  className="mx-4 mb-4 w-[calc(100%-2rem)]"
                  variant={isSelected ? "primary" : "secondary"}
                  onClick={() => toggleOfferedItem(listing.id)}
                >
                  {isSelected ? "Selected" : "Select"}
                </Button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900">AI Fairness & Fraud Check</h3>
        <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          {score ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className={`text-sm font-semibold ${fairnessTone}`}>
                  Fairness score: {score.fairnessScore}% ({score.verdict})
                </p>
                <p className="text-xs text-slate-500">Value gap: ${valueGap}</p>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full rounded-full transition-all ${
                    score.fairnessScore >= 85
                      ? "bg-emerald-500"
                      : score.fairnessScore >= 65
                        ? "bg-amber-500"
                        : "bg-rose-500"
                  }`}
                  style={{ width: `${score.fairnessScore}%` }}
                />
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-600">Select target and at least one offered item to see fairness score.</p>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
            Similar historical swaps approved by trusted traders.
          </div>
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
            Meet in safe public locations and confirm item condition live.
          </div>
        </div>

        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="mt-4 h-28 w-full rounded-2xl border border-slate-200 p-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          placeholder="Add a trade message and terms..."
        />

        {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}
        {successMessage ? <p className="mt-3 text-sm text-emerald-700">{successMessage}</p> : null}

        <div className="mt-4 flex flex-wrap gap-2">
          <Button disabled={loading}>{loading ? "Submitting..." : "Submit trade offer"}</Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setSelectedOfferedIds([]);
              setMessage("");
              setError("");
              setSuccessMessage("");
            }}
          >
            Clear selection
          </Button>
        </div>
      </section>

      {target ? (
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-700">Current trade setup</p>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-3">
              <p className="text-xs font-semibold uppercase text-slate-500">You offer</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{offeredItems.length} selected item(s)</p>
              <p className="mt-1 text-xs text-slate-600">Total value: ${offeredValue}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-3">
              <p className="text-xs font-semibold uppercase text-slate-500">You receive</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{target.title}</p>
              <p className="mt-1 text-xs text-slate-600">Target value: ${target.tradeValue}</p>
            </div>
          </div>

          {offeredItems.length > 0 ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {offeredItems.map((item) => (
                <article key={item.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <div className="relative aspect-[16/10] w-full bg-slate-100">
                    <Image src={item.images[0]} alt={item.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-xs text-slate-600">${item.tradeValue}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </section>
      ) : null}
    </form>
  );
}